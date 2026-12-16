/**
 * A dashboard card for the repos that Home Assistant's GitHub integration follows: one entry per repo with its
 * version and its numbers, and those that need something (an open issue, an open pull request, commits after the
 * last release) apart from the quiet ones when folding is on.
 */
import { LitElement, css, html, nothing } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { GestureDetector, hasGestures } from "./actions";
import type { Gesture } from "./actions";
import { CARD_VERSION, DEFAULT_NUMBERS_LOOK, DEFAULT_TAP, NUMBERS, NUMBERS_LOOKS, TAPS, TODOS } from "./const";
import type { NumberKey } from "./const";
import "./editor";
import { ScrollFade, fadeStyles } from "./fade";
import type { HomeAssistant } from "./hass";
import {
    cardSize,
    filledHeights,
    gridRows,
    heightStyle,
    listHeight,
    removedOptions,
    rowsHeight,
    validHeight,
    validListRows,
    validRows,
    wholeRows,
} from "./list-size";
import { browserLanguage, translate } from "./localize/localize";
import { idsInfo, lookHeader, lookMessage, lookScroll, markBar, nothingToShow, problem, revealIn } from "./look";
import { byOwner, formatNumber, githubSensors, hasTodo, isSingle, knowsUnreleased, reposOf, selectRepos, shownNumbers } from "./repos";
import type { GithubReposCardConfig, Repo } from "./types";

console.info(
    `%c  GITHUB-REPOS-CARD \n%c  ${CARD_VERSION}    `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray",
);

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

/** The fewest columns of a sections view the card takes. */
const MIN_COLUMNS = 9;
/**
 * The least rows the card can be held to: the title, and one repo on two lines under its owner's name, at the card's
 * narrowest.
 */
const MIN_ROWS = 2;
/** Under this width the card's padding is 12 px, and what goes with it tightens. */
const NARROW_PX = 400;
/** Between a repo's name, its numbers and its version on one line, as in the styles. */
const PART_GAP_PX = 10;
/**
 * Room for a measure read in fractions of a pixel, so a text exactly as wide as its room still fits. Smaller than the
 * 1/64 px a browser lays out in.
 */
const SLACK_PX = 0.01;
/** The numbers coloured when there are some, by the class that gives each its colour. */
const COLOURED: Partial<Record<NumberKey, string>> = { stargazers_count: "stars", issues_count: "issues", pulls_count: "pulls" };

const px = (value: string): number => parseFloat(value) || 0;

/** A part's width in the layout's pixels, which a dialog's opening scale leaves alone, unlike a drawn width. */
const layoutWidth = (part: Element): number => px(getComputedStyle(part).width);

/** How much taller the list gets once its fold has slid open or shut: nothing while it isn't sliding. */
function slideLeft(list: HTMLElement): number {
    const fold = list.querySelector<HTMLElement>(".fold");
    if (!fold) {
        return 0;
    }
    const full = fold.classList.contains("open") ? (fold.firstElementChild?.scrollHeight ?? 0) : 0;
    return full - fold.getBoundingClientRect().height;
}

const registry = window as unknown as { customCards?: CardRegistration[] };
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
    type: "github-repos-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/github-repos-card",
    preview: true,
});

@customElement("github-repos-card")
export class GithubReposCard extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    /** "grid" in a sections view, where the card's rows are set in its layout tab. */
    @property({ attribute: false }) public layout?: string;
    @state() private config?: GithubReposCardConfig;
    @state() private open = false;
    /** While the quiet repos slide open or shut, which hides the scrollbar's thumb, as it would change size on every frame. */
    @state() private sliding = false;
    /** Whether every repo fits on one line, which the card measures after each render and change in its width. */
    @state() private oneLine = false;
    /** Narrower than 400 px, as measured. */
    @state() private narrow = false;
    private slideTimer?: number;
    /** Whether any shown repo has a version, so one without keeps the version's place on one line. */
    private versions = false;
    private sensors: string[] = [];
    private sensorsOf?: HomeAssistant["entities"];
    /** The longest version and the longest number shown, in characters, which size their columns. */
    private chars = { version: 0, number: 1 };

    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measureSoon());
    /** Whether the card's size is followed, until it leaves the page. */
    private observing = false;
    private frame?: number;
    /** The standard actions of a card of one repo. */
    private readonly gestures = new GestureDetector(
        () => this.config,
        (gesture) => this.act(gesture),
    );
    private actsOn?: string;

    constructor() {
        super();
        // Fades the edges of the list where it scrolls, through the card's own lifecycle.
        new ScrollFade(
            this,
            () => this.renderRoot.querySelectorAll<HTMLElement>(".list"),
            () => this.config?.hide_scrollbar === true,
        );
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("github-repos-card-editor");
    }

    /** Every followed repo, so the card shows something the moment it is added from the picker. */
    public static getStubConfig(): Record<string, unknown> {
        return {};
    }

    public setConfig(config: GithubReposCardConfig): void {
        const error = (key: string, values: Record<string, string | number> = {}) =>
            new Error(
                Object.entries(values).reduce(
                    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
                    translate(browserLanguage(), key),
                ),
            );
        const lists = [config?.repos, config?.exclude];
        if (
            !config ||
            (config.unreleased_entity !== undefined && typeof config.unreleased_entity !== "string") ||
            lists.some((list) => list !== undefined && (!Array.isArray(list) || list.some((name) => typeof name !== "string")))
        ) {
            throw error("common.invalid_configuration");
        }
        // A quoted "false" would otherwise count as set, and a number as a text would be drawn as it is.
        const typed = (key: string, type: string) => config[key] == null || typeof config[key] === type;
        const wrong =
            ["title", "icon"].find((key) => !typed(key, "string")) ??
            [...NUMBERS.map(({ option }) => option), ...TODOS, "fold_quiet", "hide_scrollbar"].find((key) => !typed(key, "boolean"));
        if (wrong) {
            throw error("common.invalid_type", { option: wrong });
        }
        const removed = removedOptions(config);
        if (removed.length > 0) {
            throw error("common.removed_options", { options: removed.join(", ") });
        }
        if (config.numbers_look != null && !NUMBERS_LOOKS.includes(config.numbers_look)) {
            throw error("common.invalid_numbers_look");
        }
        if (config.tap != null && !TAPS.includes(config.tap)) {
            throw error("common.invalid_tap");
        }
        if (!validRows(config, MIN_ROWS)) {
            throw error("common.invalid_rows", { min: MIN_ROWS });
        }
        if (!validHeight(config, MIN_ROWS)) {
            throw error("common.invalid_height", { min: rowsHeight(MIN_ROWS) });
        }
        if (!validListRows(config)) {
            throw error("common.invalid_list_rows");
        }
        this.config = { ...config };
    }

    public getCardSize(): number {
        return cardSize(this.config ?? {});
    }

    /**
     * In a sections view the card takes a whole section by default, never more, and no less than three quarters of one.
     * With no rows or height of its own it follows its content, which the layout tab calls automatic.
     */
    public getGridOptions(): Record<string, unknown> {
        const rows = gridRows(this.config ?? {});
        return { columns: 12, min_columns: MIN_COLUMNS, max_columns: 12, min_rows: MIN_ROWS, ...(rows === undefined ? {} : { rows }) };
    }

    /** Back on the page, such as from another view, the card is followed and measured again without waiting for its data. */
    public connectedCallback(): void {
        super.connectedCallback();
        if (this.hasUpdated) {
            this.requestUpdate();
        }
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        this.resizes?.disconnect();
        this.observing = false;
        cancelAnimationFrame(this.frame ?? 0);
        window.clearTimeout(this.slideTimer);
        this.sliding = false;
        this.gestures.dispose();
    }

    protected updated(): void {
        if (!this.isConnected) {
            return;
        }
        const card = this.renderRoot.querySelector("ha-card");
        if (card) {
            this.resizes?.observe(card);
            this.observing = true;
        }
        // Set on the host, as the list's own style holds the height the card's rows gave it.
        this.style.setProperty("--version-chars", String(this.chars.version));
        this.style.setProperty("--number-chars", String(this.chars.number));
        this.measureSoon();
    }

    private measureSoon(): void {
        cancelAnimationFrame(this.frame ?? 0);
        this.frame = requestAnimationFrame(() => {
            markBar(this, this.renderRoot.querySelector<HTMLElement>(".look-scroll"));
            const width = this.renderRoot.querySelector<HTMLElement>("ha-card")?.offsetWidth ?? 0;
            if (width > 0 && width < NARROW_PX !== this.narrow) {
                this.narrow = !this.narrow;
                return;
            }
            // A layout that changes is drawn on the next render, which measures again. Rows filled to the one still drawn
            // would hold the card at its old height for a frame.
            if (this.measure()) {
                this.fillRows();
            }
        });
    }

    /**
     * Following its content in a sections view, the card ends on a whole row, so the cards under it stay on the rows. What
     * that leaves over goes to a list that scrolls, and otherwise is under the list. The height is the one the card comes
     * to once its fold has slid, so the card slides there with it rather than a row at a time.
     */
    private fillRows(): void {
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        const list = card?.querySelector<HTMLElement>(":scope > .list");
        if (!card) {
            return;
        }
        if (this.layout !== "grid" || heightStyle(this.config ?? {}, this.layout) !== "") {
            card.style.minHeight = "";
            list?.style.removeProperty("max-height");
            return;
        }
        if (!list) {
            // A problem fills the card, so the card is measured without the height it was given the last time.
            card.style.minHeight = "";
            card.style.minHeight = `${wholeRows(card.getBoundingClientRect().height - SLACK_PX)}px`;
            return;
        }
        const box = card.getBoundingClientRect();
        const style = getComputedStyle(card);
        const foot = px(style.paddingBottom) + px(style.borderBottomWidth);
        const listBox = list.getBoundingClientRect();
        // A scroll height is a whole number, so a list that shows all of its content is measured by its box.
        const tall = (list.scrollHeight > list.clientHeight ? list.scrollHeight : listBox.height) + slideLeft(list);
        const fill = filledHeights(listBox.top - box.top + foot, tall, listHeight(this.config ?? {}));
        card.style.minHeight = `${fill.card}px`;
        if (fill.list === undefined) {
            list.style.removeProperty("max-height");
        } else {
            list.style.maxHeight = `${fill.list}px`;
        }
    }

    /**
     * Every repo on one line when every one of them fits, its full name at its own width with the numbers and the version
     * beside it, and otherwise every repo on two, so the rows are all of a height. Measured with the parts laid out as on
     * one line, whichever layout is drawn, so the choice doesn't flip back and forth, and with the list's scroll put back,
     * as a list laid out lower for a moment loses its place. A hidden card measures nothing. Returns false when the
     * layout changed, as the one drawn is then about to be redrawn.
     */
    private measure(): boolean {
        const list = this.renderRoot.querySelector<HTMLElement>(".list");
        const repos = [...(list?.querySelectorAll<HTMLElement>(".repo") ?? [])];
        if (!list || !repos.length || !list.clientWidth) {
            return true;
        }
        const scrolled = list.scrollTop;
        const names = repos.map((repo) => repo.querySelector<HTMLElement>(".name"));
        const wraps = names.map((name) => name?.style.cssText ?? "");
        // Each name at its own width: on one line and uncapped by the room it has now.
        names.forEach((name) => name && (name.style.cssText = "white-space: nowrap; max-width: none"));
        list.classList.add("as-one");
        const fits = repos.every((repo, index) => {
            const style = getComputedStyle(repo);
            const room = px(style.width) - px(style.paddingLeft) - px(style.paddingRight);
            const parts = [names[index], repo.querySelector(".numbers"), repo.querySelector(".version")].filter((part) => part !== null);
            const need = parts.reduce((sum, part) => sum + layoutWidth(part), 0) + PART_GAP_PX * (parts.length - 1);
            return need <= room + SLACK_PX;
        });
        list.classList.remove("as-one");
        names.forEach((name, index) => name && (name.style.cssText = wraps[index]));
        list.scrollTop = scrolled;
        if (fits !== this.oneLine) {
            this.oneLine = fits;
            return false;
        }
        return true;
    }

    /** The card's inline style: the height it is held to, or the most its list takes while it follows its content. */
    private cardStyle(): string {
        return heightStyle(this.config ?? {}, this.layout) || `--github-repos-list: ${listHeight(this.config ?? {})}px`;
    }

    protected shouldUpdate(changed: PropertyValues): boolean {
        const previous = changed.get("hass") as HomeAssistant | undefined;
        // A card moved to another place starts following its size again at its next render.
        if (!this.observing) {
            return true;
        }
        // The shortcut below is only for a hass update alone: a config or fold change in the same batch must still draw.
        if (!changed.has("hass") || changed.size > 1 || !previous || !this.hass) {
            return true;
        }
        if (previous.entities !== this.hass.entities || previous.devices !== this.hass.devices || previous.locale !== this.hass.locale) {
            return true;
        }
        // Home Assistant hands the card every state change in the house; only the GitHub integration's sensors matter.
        if (this.sensorsOf !== this.hass.entities) {
            this.sensorsOf = this.hass.entities;
            this.sensors = [...githubSensors(this.hass).values()].flatMap((keys) => [...keys.values()]);
        }
        const watched = this.config?.unreleased_entity ? [...this.sensors, this.config.unreleased_entity] : this.sensors;
        return watched.some((entity) => previous.states[entity] !== this.hass?.states[entity]);
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        const followed = reposOf(this.hass, this.config.unreleased_entity);
        const { shown, missing } = selectRepos(followed, this.config);
        const config = this.config;
        const busy = config.fold_quiet ? shown.filter((repo) => hasTodo(repo, config)) : shown;
        const quiet = config.fold_quiet ? shown.filter((repo) => !hasTodo(repo, config)) : [];
        const columns = this.columns(shown);
        this.versions = shown.some((repo) => repo.version);
        const classes = [
            heightStyle(config, this.layout) ? "held" : "follows",
            `numbers-${config.numbers_look ?? DEFAULT_NUMBERS_LOOK}`,
            this.oneLine && "one-line",
            !columns.length && "bare",
            this.narrow && "narrow",
            this.sliding && "look-sliding",
        ];
        this.chars = {
            version: Math.max(0, ...shown.map((repo) => repo.version?.length ?? 0)),
            number: Math.max(1, ...columns.map((column) => column.chars)),
        };
        return html`
            <ha-card class="${classes.filter(Boolean).join(" ")}" style=${this.cardStyle()}>
                ${
                    // An icon alone is a header too, as on the other cards.
                    config.title?.trim() || config.icon
                        ? html`<div class="look-header">
                              ${config.icon ? html`<span class="look-disc"><ha-icon icon=${config.icon}></ha-icon></span>` : nothing}
                              ${config.title?.trim() ? html`<div class="look-title" title=${config.title}>${config.title}</div>` : nothing}
                          </div>`
                        : nothing
                }
                ${shown.length ? [this.missingLine(missing), this.unreleasedLine()] : this.noRepos(missing, followed.length > 0)}
                ${
                    shown.length
                        ? html`<div class="list look-scroll" @transitionend=${this.slid}>
                              ${this.group(busy, shown, columns)} ${quiet.length ? this.quietLine(quiet.length) : nothing}
                              ${quiet.length ? this.fold(this.group(quiet, shown, columns)) : nothing}
                          </div>`
                        : nothing
                }
            </ha-card>
        `;
    }

    private missingText(missing: string[]): string {
        return this.text(missing.length === 1 ? "common.missing_one" : "common.missing_other", { count: String(missing.length) });
    }

    /** Over the repos: how many of those listed aren't followed, with their names behind the line's button. */
    private missingLine(missing: string[]): TemplateResult | typeof nothing {
        return missing.length ? this.line("mdi:help-circle-outline", this.missingText(missing), missing) : nothing;
    }

    /** Over the repos: that the sensor of unreleased work can't be read, as the versions then look released when they may not be. */
    private unreleasedLine(): TemplateResult | typeof nothing {
        const entity = this.config?.unreleased_entity;
        const sensor = this.hass?.states[entity ?? ""];
        if (!entity || knowsUnreleased(sensor)) {
            return nothing;
        }
        return sensor
            ? this.line("mdi:cloud-off-outline", this.text("common.unreleased_unread"), [entity])
            : this.line("mdi:help-circle-outline", this.text("common.unreleased_missing"), [entity]);
    }

    private line(icon: string, text: string, ids: string[]): TemplateResult {
        return html`<div class="look-message">
            <ha-icon icon=${icon}></ha-icon>
            <div class="look-message-text"><span class="look-message-words">${text}</span> ${idsInfo(ids)}</div>
        </div>`;
    }

    /** In place of the repos: none of those listed is followed, nothing is, or the card's own options leave all of them out. */
    private noRepos(missing: string[], followed: boolean): TemplateResult {
        if (missing.length) {
            return problem("missing", this.missingText(missing), { ids: missing });
        }
        return followed
            ? nothingToShow("mdi:source-repository", this.text("common.none_shown"))
            : problem("setup", this.text("common.no_repos"));
    }

    /**
     * Repos in a panel for each owner when the card shows more than one, and otherwise as they are: an owner the same
     * on every line tells nothing, so it is left to the tooltip.
     */
    private group(repos: Repo[], shown: Repo[], columns: Column[]): TemplateResult[] {
        if (new Set(shown.map((repo) => repo.owner.toLowerCase())).size < 2) {
            return repos.map((repo) => this.repo(repo, columns));
        }
        return byOwner(repos).map(({ owner, repos: own }) => {
            const count = this.text(own.length === 1 ? "common.owner_repos_one" : "common.owner_repos_other", {
                count: String(own.length),
            });
            return html`
                <div class="panel">
                    <div class="owner">
                        <span class="owner-name">${owner}</span><span class="count" title=${count} aria-label=${count}>${own.length}</span>
                    </div>
                    ${own.map((repo) => this.repo(repo, columns))}
                </div>
            `;
        });
    }

    /** One repo: its name with the version on the right, and its numbers under them, or between them on one line. */
    private repo(repo: Repo, columns: Column[]): TemplateResult {
        const body = html`
            <span class="top">
                <span class="full-name" title=${repo.fullName}>
                    <span class="name">${repo.name}</span>
                </span>
                ${
                    repo.version
                        ? html`<span class="version ${repo.unreleased ? "unreleased" : ""}" title=${this.versionTitle(repo)}
                              >${repo.version}</span
                          >`
                        : this.versions
                          ? html`<span class="version empty"></span>`
                          : nothing
                }
            </span>
            ${columns.length ? html`<span class="numbers">${columns.map((column) => this.number(repo, column))}</span>` : nothing}
        `;
        if (this.config && (this.config.tap ?? DEFAULT_TAP) === "more_info") {
            if (isSingle(this.config)) {
                if (!hasGestures(this.config)) {
                    return html`<div class="repo">${body}</div>`;
                }
                this.actsOn = repo.entity;
                return html`<button
                    class="repo"
                    @pointerdown=${(event: PointerEvent) => this.gestures.pointerDown(event)}
                    @pointerup=${() => this.gestures.pointerUp()}
                    @pointercancel=${() => this.gestures.pointerUp()}
                    @pointerleave=${() => this.gestures.pointerUp()}
                    @click=${() => this.gestures.click()}
                >
                    ${body}
                </button>`;
            }
            return html`<button class="repo" @click=${() => this.moreInfo(repo.entity)}>${body}</button>`;
        }
        return html`<a class="repo" href=${repo.url} target="_blank" rel="noopener noreferrer">${body}</a>`;
    }

    /** What a version's pill says of it: the latest release, or commits after it, with their number where it is known. */
    private versionTitle(repo: Repo): string {
        if (!repo.unreleased) {
            return this.text("common.latest_release");
        }
        if (!repo.commits) {
            return this.text("common.unreleased");
        }
        return this.text(repo.commits === 1 ? "common.unreleased_count_one" : "common.unreleased_count_other", {
            count: String(repo.commits),
        });
    }

    /** A number in its column. Stars, issues and pull requests are coloured when there are some; a missing number is a dash. */
    private number(repo: Repo, column: Column): TemplateResult {
        const value = repo.numbers[column.key];
        const kind = COLOURED[column.key] ?? "";
        return html`<span class="number ${value ? kind : "zero"}" title=${this.text(`numbers.${column.key}`)}>
            <ha-icon icon=${column.icon}></ha-icon>${value === undefined ? "–" : formatNumber(value, this.language())}
        </span>`;
    }

    /** The line that stands for the quiet repos and folds them open and shut. */
    private quietLine(count: number): TemplateResult {
        return html`<button class="quiet" aria-expanded=${this.open} @click=${this.toggle}>
            <ha-icon class="tick" icon="mdi:check"></ha-icon>
            <span class="quiet-text">${this.text(count === 1 ? "common.quiet_one" : "common.quiet_other", { count: String(count) })}</span>
            <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
        </button>`;
    }

    private readonly toggle = (): void => {
        this.open = !this.open;
        this.sliding = true;
        window.clearTimeout(this.slideTimer);
        // The slide's end lifts it. Without a slide, as with reduced motion, there is no end to wait for.
        this.slideTimer = window.setTimeout(() => (this.sliding = false), 1000);
    };

    /** The quiet repos that have slid open are scrolled into view, with the line that opened them. */
    private readonly slid = (event: TransitionEvent): void => {
        const fold = event.target as HTMLElement;
        if (event.propertyName !== "grid-template-rows" || !fold.classList?.contains("fold")) {
            return;
        }
        window.clearTimeout(this.slideTimer);
        this.sliding = false;
        const line = fold.previousElementSibling;
        if (this.open && line instanceof HTMLElement && event.currentTarget instanceof HTMLElement) {
            revealIn(event.currentTarget, line, fold);
        }
    };

    /** The quiet repos, which slide open and shut. Shut, they stay in the page, so the change can be animated. */
    private fold(content: TemplateResult[]): TemplateResult {
        return html`<div class="fold ${this.open ? "open" : ""}" ?inert=${!this.open}>
            <div class="fold-in">${content}</div>
        </div>`;
    }

    /** The shown numbers' columns, each with the length of its widest number. The columns are as wide as the widest of all. */
    private columns(repos: Repo[]): Column[] {
        const language = this.language();
        return shownNumbers(this.config ?? { type: "" }).map(({ key, icon }) => {
            return { key, icon, chars: Math.max(1, ...repos.map((repo) => formatNumber(repo.numbers[key] ?? 0, language).length)) };
        });
    }

    /** Home Assistant's own handler runs the action, for the repo's sensor. */
    private act(action: Gesture): void {
        const { tap_action, hold_action, double_tap_action } = this.config ?? {};
        const config = { entity: this.actsOn, tap_action, hold_action, double_tap_action };
        this.dispatchEvent(new CustomEvent("hass-action", { detail: { config, action }, bubbles: true, composed: true }));
    }

    private moreInfo(entityId: string): void {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    }

    /** A text in the viewer's language, with `{name}` in it replaced, so a translation can put the value where it reads right. */
    private text(key: string, values: Record<string, string> = {}): string {
        return translate(this.language(), key).replace(/\{(\w+)\}/g, (match, name: string) => values[name] ?? match);
    }

    private language(): string {
        return this.hass?.locale?.language || this.hass?.language || browserLanguage();
    }

    static get styles(): CSSResultGroup {
        return [
            lookHeader,
            lookMessage,
            lookScroll,
            css`
                /* A column, so that held to a height the title and the messages stay put and the list scrolls. */
                ha-card {
                    box-sizing: border-box;
                    /* ha-card's own transition covers every property, so a change of its height would animate. */
                    transition: none;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    padding: 16px;
                    font-variant-numeric: tabular-nums;
                    /* How far a row reaches past its text. Its hover stops 2 px short of that. */
                    --github-repos-tint: 6px;
                    --github-repos-stars: var(--github-repos-stars-color, #bf8700);
                    --github-repos-issues: var(--github-repos-issues-color, #2da44e);
                    --github-repos-pulls: var(--github-repos-pulls-color, #8957e5);
                    --github-repos-unreleased: var(--github-repos-unreleased-color, var(--warning-color, #ffa600));
                }

                /* Under 400 px the card's padding is 12 px. The scrollbar is in its middle, which leaves a row 4 px past its text. */
                ha-card.narrow {
                    padding: 12px;
                    --look-pad: 12px;
                    --github-repos-tint: 4px;
                }

                /* Named, as card-mod may put an element of its own first in the card. */
                .look-header ~ *,
                .look-message ~ .list {
                    margin-top: 8px;
                }

                /* A row reaches past its text at both ends, for its hover and its focus ring: the list makes room for it at its start, and at its end it is the room the scrollbar leaves. */
                .list {
                    flex: 1 1 auto;
                    min-height: 0;
                    margin-inline-start: calc(-1 * var(--github-repos-tint));
                    padding-inline-start: var(--github-repos-tint);
                }

                /* Following its content, the list is as tall as its repos, up to the height the config gives it. */
                .follows > .list {
                    flex: 0 1 auto;
                    max-height: var(--github-repos-list);
                }

                /*
                 * The bar starts and ends where the rows' text does: inside a repo's padding, or the quiet line's while
                 * the fold is shut, and level with the edge of an owner's panel where one starts or ends the list.
                 */
                .list {
                    --github-repos-track: 10px;
                }

                .numbers-tiles .list {
                    --github-repos-track: 8px;
                }

                .one-line .list,
                .bare .list {
                    --github-repos-track: 6px;
                }

                .list::-webkit-scrollbar-track {
                    margin-block: var(--github-repos-track);
                }

                .list:has(> .quiet):not(:has(> .fold.open))::-webkit-scrollbar-track {
                    margin-bottom: 6px;
                }

                .list:has(> .panel:first-child)::-webkit-scrollbar-track {
                    margin-top: 0;
                }

                .list:has(> .panel:last-child)::-webkit-scrollbar-track,
                .list:has(> .fold.open > .fold-in > .panel:last-child)::-webkit-scrollbar-track {
                    margin-bottom: 0;
                }

                /* The card slides to its new height with the fold that changes it. */
                ha-card.look-sliding {
                    transition: min-height var(--ha-animation-duration-normal, 250ms) ease;
                }

                /* A repo on two lines: its name and version, and its numbers under them. */
                .repo,
                .quiet {
                    position: relative;
                    display: block;
                    box-sizing: border-box;
                    width: calc(100% + 2 * var(--github-repos-tint));
                    min-height: 64px;
                    margin: 0 calc(-1 * var(--github-repos-tint));
                    padding: 10px var(--github-repos-tint);
                    border: none;
                    border-radius: 8px;
                    background: none;
                    color: inherit;
                    font: inherit;
                    text-align: left;
                    text-decoration: none;
                    cursor: pointer;
                    /* Keeps the lit area behind the row's own content and in front of what is behind the row. */
                    isolation: isolate;
                }

                /* A long press is the repo's own action, not the start of a text selection. */
                button.repo {
                    user-select: none;
                    -webkit-touch-callout: none;
                }

                div.repo {
                    cursor: default;
                }

                /*
                 * What lights on hover is drawn inside the row: 4 px past the row's text at its start, 2 px short of the
                 * row's end, so it stays off the scrollbar, and 2 px off the rule above the row and the one under it.
                 */
                .repo::after {
                    content: "";
                    position: absolute;
                    inset: 3px 2px 2px calc(var(--github-repos-tint) - 4px);
                    z-index: -1;
                    border-radius: 8px;
                }

                /* A panel has no scrollbar beside the row, so there the lit area reaches as far past the text at its end. */
                .panel .repo::after {
                    right: calc(var(--github-repos-tint) - 4px);
                }

                /* A rule above each row but the first. It is a line of its own, as wide as the row's text, as one drawn by the row would bend with its corners. */
                .repo::before,
                .quiet::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: var(--github-repos-tint);
                    right: var(--github-repos-tint);
                    border-top: 1px solid var(--divider-color);
                }

                .list > :first-child::before,
                .owner + .repo::before,
                .panel + .quiet::before {
                    content: none;
                }

                /* Inside the row, as the list scrolls and so clips whatever is drawn outside it. */
                .repo:focus-visible,
                .quiet:focus-visible {
                    outline: 2px solid var(--primary-color);
                    outline-offset: -2px;
                }

                .top {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    line-height: 20px;
                }

                /* The name wraps rather than being cut: a name cut short is another repo. */
                .full-name {
                    flex: 1;
                    min-width: 0;
                    display: flex;
                    font-size: 14px;
                }

                .name {
                    flex: none;
                    max-width: 100%;
                    font-weight: var(--ha-font-weight-medium, 500);
                    overflow-wrap: anywhere;
                }

                .version {
                    flex: none;
                    min-width: 44px;
                    box-sizing: border-box;
                    padding: 0 8px;
                    border-radius: 999px;
                    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    color: var(--secondary-text-color);
                    font-size: 12px;
                    line-height: 18px;
                    text-align: center;
                    white-space: nowrap;
                    /* Its width on one line, where every version is as wide as the widest. */
                    --one-line-version: max(44px, calc(var(--version-chars) * 1ch + 16px));
                }

                .version.unreleased {
                    background: color-mix(in srgb, var(--github-repos-unreleased) 15%, transparent);
                    color: var(--github-repos-unreleased);
                }

                .version.empty {
                    display: none;
                }

                /*
                 * The numbers in columns of one width, each number centred in its own. On two lines the columns share the
                 * row, and go to a line more only when a column would be narrower than its widest number.
                 */
                .numbers {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(calc(var(--number-chars) * 1ch + 20px), 1fr));
                    margin-top: 3px;
                    line-height: 20px;
                }

                .number {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 3px;
                    box-sizing: border-box;
                    min-width: 0;
                    font-size: 13px;
                    white-space: nowrap;
                    color: var(--secondary-text-color);
                }

                .number ha-icon,
                .quiet .tick {
                    --mdc-icon-size: 16px;
                    width: 16px;
                    height: 16px;
                    display: inline-flex;
                    flex: none;
                }

                .number.zero {
                    opacity: 0.6;
                }

                .number.stars {
                    color: var(--github-repos-stars);
                }

                .number.issues {
                    color: var(--github-repos-issues);
                }

                .number.pulls {
                    color: var(--github-repos-pulls);
                }

                .numbers-rules .number + .number {
                    border-left: 1px solid color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
                }

                .numbers-tiles .repo {
                    padding-top: 8px;
                    padding-bottom: 8px;
                }

                .numbers-tiles .numbers {
                    gap: 4px;
                    margin-top: 4px;
                }

                .numbers-tiles .number {
                    padding: 2px 0;
                    border-radius: 6px;
                    background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
                }

                /* Every repo on one line, the name, the numbers and the version at the end, when all of them fit.
                   With no numbers shown a repo is one line anyway. */
                .one-line .repo,
                .bare .repo,
                .quiet {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    min-height: 32px;
                    padding-top: 0;
                    padding-bottom: 0;
                }

                .one-line .top {
                    display: contents;
                }

                .one-line .full-name {
                    flex: 1 1 auto;
                }

                /*
                 * As on one line, which measure() lays the parts out as in either layout: every version as wide as the
                 * widest, an empty one keeping its room, and the numbers' columns as wide as the widest number of all.
                 */
                .one-line .version,
                .as-one .version {
                    order: 1;
                    display: block;
                    width: var(--one-line-version);
                }

                .one-line .version.empty,
                .as-one .version.empty {
                    visibility: hidden;
                }

                .one-line .numbers,
                .as-one .numbers {
                    display: flex;
                    flex: none;
                    width: max-content;
                    margin-top: 0;
                }

                /* The icon, its gap and 5 px of air. */
                .one-line .number,
                .as-one .number {
                    width: calc(var(--number-chars) * 1ch + 24px);
                }

                /* Between rules a number keeps 3 px at each end, beside the rule's own pixel. */
                .numbers-rules.one-line .number,
                .numbers-rules .as-one .number {
                    width: calc(var(--number-chars) * 1ch + 26px);
                }

                /* A tile keeps 3 px inside each end, on one line and as the least its column gets on two. */
                .numbers-tiles.one-line .number,
                .numbers-tiles .as-one .number {
                    width: calc(var(--number-chars) * 1ch + 25px);
                }

                .numbers-tiles .numbers {
                    grid-template-columns: repeat(auto-fit, minmax(calc(var(--number-chars) * 1ch + 25px), 1fr));
                }

                .quiet {
                    gap: 8px;
                    font-size: 13px;
                    color: var(--secondary-text-color);
                }

                /*
                 * The chevron stands where the line's content ends. The arrow is narrower than its 20 px icon, so the icon
                 * is in a box that shows 15 px of it and clips, and the icon's corners reach nowhere as it turns.
                 */
                .chev-end {
                    flex: none;
                    width: 15px;
                    height: 20px;
                    margin-left: auto;
                    overflow: hidden;
                }

                /* Points right while the fold is shut and turns down as it opens. */
                .chev {
                    display: flex;
                    width: 20px;
                    --mdc-icon-size: 20px;
                    transition: transform var(--ha-animation-duration-normal, 250ms) ease;
                }

                .quiet[aria-expanded="true"] .chev {
                    transform: rotate(90deg);
                }

                /* An owner's repos are a panel, the owner its first line, when the card shows more than one owner. A lit row keeps 4 px off its every side. */
                .panel {
                    padding: 4px calc(var(--github-repos-tint) + 4px);
                    border-radius: 10px;
                    background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
                }

                .panel + .panel,
                .panel + .quiet,
                .fold-in > .panel:first-child {
                    margin-top: 10px;
                }

                .owner {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 6px 0;
                    font-size: 14px;
                    font-weight: 600;
                    line-height: 18px;
                }

                .owner-name {
                    min-width: 0;
                    overflow-wrap: anywhere;
                }

                .owner .count {
                    flex: none;
                    margin-left: auto;
                    padding: 0 8px;
                    border-radius: 999px;
                    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    color: var(--secondary-text-color);
                    font-size: 12px;
                    font-weight: 400;
                }

                .fold {
                    display: grid;
                    grid-template-rows: 0fr;
                    transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
                }

                .fold.open {
                    grid-template-rows: 1fr;
                }

                /* It clips while it slides, so it reaches as far as a row's hover does. */
                .fold-in {
                    min-height: 0;
                    overflow: hidden;
                    margin: 0 calc(-1 * var(--github-repos-tint));
                    padding: 0 var(--github-repos-tint);
                }

                /* A touch leaves nothing lit, and nothing lights in the primary colour, which is for what is chosen. */
                @media (hover: hover) {
                    :is(a, button).repo:hover::after {
                        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
                    }

                    .quiet:hover .chev {
                        color: var(--primary-text-color);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .fold,
                    .chev,
                    ha-card.look-sliding {
                        transition: none;
                    }
                }
            `,
            fadeStyles,
        ];
    }
}

interface Column {
    key: NumberKey;
    icon: string;
    /** The length of the column's widest number. */
    chars: number;
}

declare global {
    interface HTMLElementTagNameMap {
        "github-repos-card": GithubReposCard;
    }
}
