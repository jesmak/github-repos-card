/**
 * The card's visual editor: the title and its icon, which repos, which numbers and how they look, folding and what counts as
 * something to do, the sensor of unreleased work, what a tap does and the list's greatest height. The card's height in
 * rows, for a view with no layout tab, and hiding the scrollbar are set in YAML only. Home Assistant's own form draws
 * it, so the card bundles no form components.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { DEFAULT_NUMBERS_LOOK, DEFAULT_TAP, NUMBERS, NUMBERS_LOOKS, TAPS, TODOS } from "./const";
import { dropdown, helperOf, interactionsSection, listRowsField } from "./editor-parts";
import type { HomeAssistant } from "./hass";
import { DEFAULT_LIST_ROWS, heightStyle } from "./list-size";
import { browserLanguage, translate } from "./localize/localize";
import { isSingle, reposOf, shownNumbers } from "./repos";
import type { GithubReposCardConfig } from "./types";

interface SchemaEntry {
    name: string;
}

const DEFAULTS: Record<string, unknown> = {
    ...Object.fromEntries(NUMBERS.map(({ option, shown }) => [option, shown])),
    fold_quiet: false,
    ...Object.fromEntries(TODOS.map((option) => [option, true])),
    tap: DEFAULT_TAP,
    numbers_look: DEFAULT_NUMBERS_LOOK,
    list_rows: DEFAULT_LIST_ROWS,
};

const opensGithub = (config: GithubReposCardConfig): boolean => (config.tap ?? DEFAULT_TAP) === "github";

/** One column, each part's own settings right under it, and the settings of a part that isn't shown left out. */
function schema(followed: string[], config: GithubReposCardConfig, text: (key: string) => string) {
    // A repo can be written in that isn't followed yet, so the card is ready when it is.
    const repos = { select: { multiple: true, custom_value: true, options: followed } };
    const booleans = (names: readonly string[]) => names.map((name) => ({ name, selector: { boolean: {} } }));
    return [
        { name: "title", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
        { name: "repos", selector: repos },
        { name: "exclude", selector: repos },
        {
            type: "expandable",
            name: "numbers",
            flatten: true,
            schema: [
                ...booleans(NUMBERS.map(({ option }) => option)),
                ...(shownNumbers(config).length ? [dropdown("numbers_look", NUMBERS_LOOKS, text)] : []),
            ],
        },
        { type: "expandable", name: "folding", flatten: true, schema: booleans(["fold_quiet", ...(config.fold_quiet ? TODOS : [])]) },
        { name: "unreleased_entity", selector: { entity: { domain: "sensor" } } },
        ...listRowsField(heightStyle(config, "grid") !== ""),
        // One repo has a switch for its own page, and while that is off the standard actions. Several have one choice for all.
        ...(isSingle(config)
            ? [{ name: "open_github", selector: { boolean: {} } }, ...(opensGithub(config) ? [] : [interactionsSection()])]
            : [dropdown("tap", TAPS, text)]),
    ];
}

@customElement("github-repos-card-editor")
export class GithubReposCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: GithubReposCardConfig = { type: "custom:github-repos-card" };
    private followed?: { entities: HomeAssistant["entities"]; devices: HomeAssistant["devices"]; names: string[] };

    public setConfig(config: GithubReposCardConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) {
            return nothing;
        }
        return html`
            <ha-form
                .hass=${this.hass}
                .data=${{ ...DEFAULTS, ...this.config, open_github: opensGithub(this.config) }}
                .schema=${schema(this.followedRepos(this.hass), this.config, (key) => this.text(key))}
                .computeLabel=${(entry: SchemaEntry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry: SchemaEntry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>
        `;
    }

    /** The followed repos' names, looked up again only when the registries change, not on every state change. */
    private followedRepos(hass: HomeAssistant): string[] {
        let followed = this.followed;
        if (!followed || followed.entities !== hass.entities || followed.devices !== hass.devices) {
            followed = { entities: hass.entities, devices: hass.devices, names: reposOf(hass).map((repo) => repo.fullName) };
            this.followed = followed;
        }
        return followed.names;
    }

    private valueChanged(event: CustomEvent<{ value: GithubReposCardConfig }>): void {
        const { open_github: opens, ...config }: GithubReposCardConfig = event.detail.value;
        if (isSingle(this.config)) {
            config.tap = opens === false ? "more_info" : "github";
        }
        // The standard actions are for a card of one repo, so a card of several is saved without them.
        if (!isSingle(config)) {
            delete config.tap_action;
            delete config.hold_action;
            delete config.double_tap_action;
        }
        // The defaults are shown in the form but left out of the configuration, as are empty texts and lists.
        for (const key of Object.keys(config)) {
            const value = config[key];
            if (
                value === DEFAULTS[key] ||
                value === undefined ||
                value === null ||
                value === "" ||
                (Array.isArray(value) && !value.length)
            ) {
                delete config[key];
            }
        }
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
    }

    private text(key: string): string {
        return translate(this.language(), key);
    }

    private helper(name: string): string | undefined {
        return helperOf((key) => this.text(key), name);
    }

    private language(): string {
        return this.hass?.locale?.language || this.hass?.language || browserLanguage();
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "github-repos-card-editor": GithubReposCardEditor;
    }
}
