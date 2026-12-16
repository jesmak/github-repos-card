import { afterEach, describe, expect, it, vi } from "vitest";

import "../src/github-repos-card";
import type { GithubReposCard } from "../src/github-repos-card";
import type { HomeAssistant } from "../src/hass";
import { browserLanguage, translate } from "../src/localize/localize";
import type { GithubReposCardConfig } from "../src/types";
import { fakeHass } from "./fixture";

const HASS = fakeHass([
    { fullName: "matti/sauna_sensor", release: "v1.2.0", numbers: { issues_count: 2, stargazers_count: 1234 } },
    { fullName: "example-org/aurora-card", release: "v2.0.0", unreleased: true },
    { fullName: "matti/heating", numbers: { pulls_count: 1 } },
    { fullName: "matti/lake-level", release: "v0.3.1" },
    { fullName: "matti/mailbox", release: "v1.0.0" },
]);

async function card(config: Partial<GithubReposCardConfig> = {}, hass: HomeAssistant = HASS, layout?: string): Promise<GithubReposCard> {
    const element = document.createElement("github-repos-card");
    element.setConfig({ type: "custom:github-repos-card", ...config } as GithubReposCardConfig);
    element.hass = hass;
    element.layout = layout;
    document.body.append(element);
    await element.updateComplete;
    return element;
}

function names(element: GithubReposCard): string[] {
    return [...(element.shadowRoot?.querySelectorAll(".repo .name") ?? [])].map((name) => name.textContent ?? "");
}

function owners(element: GithubReposCard): string[] {
    return [...(element.shadowRoot?.querySelectorAll(".owner") ?? [])].map(
        (owner) => `${text(owner.querySelector(".owner-name"))} ${text(owner.querySelector(".count"))}`,
    );
}

function text(element: Element | null | undefined): string {
    return (element?.textContent ?? "").replace(/\s+/g, " ").trim();
}

describe("github-repos-card", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("follows its size again after a move that also hands it a new hass", async () => {
        const observed: Element[] = [];
        vi.stubGlobal(
            "ResizeObserver",
            class {
                observe = (element: Element) => observed.push(element);
                unobserve = () => undefined;
                disconnect = () => observed.splice(0);
            },
        );
        const element = await card();
        const shown = element.shadowRoot!.querySelector("ha-card");
        expect(observed).toContain(shown);
        element.remove();
        expect(observed).toHaveLength(0);
        document.body.append(element);
        element.hass = { ...element.hass! };
        await element.updateComplete;
        expect(observed).toContain(shown);
        vi.unstubAllGlobals();
    });

    it("shows every repo alphabetically, each linking to GitHub", async () => {
        const element = await card();
        expect(names(element)).toEqual(["aurora-card", "heating", "lake-level", "mailbox", "sauna_sensor"]);
        const link = element.shadowRoot?.querySelector<HTMLAnchorElement>("a.repo");
        expect(link?.href).toBe("https://github.com/example-org/aurora-card");
        expect(link?.target).toBe("_blank");
    });

    it("marks a version with commits after it, and shows none for a repo with no release", async () => {
        const element = await card();
        const versions = [...(element.shadowRoot?.querySelectorAll(".version:not(.empty)") ?? [])];
        // The one without a release keeps an empty place, so the numbers line up when they are on one line.
        expect(element.shadowRoot?.querySelectorAll(".version.empty").length).toBe(1);
        expect(versions.map((version) => text(version))).toEqual(["v2.0.0", "v0.3.1", "v1.0.0", "v1.2.0"]);
        expect(versions[0].classList.contains("unreleased")).toBe(true);
        expect(versions[1].classList.contains("unreleased")).toBe(false);
    });

    it("gives every column of numbers the width of the widest number of all", async () => {
        const element = await card();
        const rows = [...(element.shadowRoot?.querySelectorAll(".numbers") ?? [])];
        expect(rows.map((row) => row.children.length)).toEqual([5, 5, 5, 5, 5]);
        expect(text(rows[4].children[2])).toBe("1,2 t.");
        expect(element.style.getPropertyValue("--number-chars")).toBe("6");
    });

    it.each<[string, Record<string, unknown>, string]>([
        ["only centred by default", {}, "numbers-plain"],
        ["with rules between them", { numbers_look: "rules" }, "numbers-rules"],
        ["on tiles", { numbers_look: "tiles" }, "numbers-tiles"],
    ])("draws the numbers %s", async (_name, config, look) => {
        const element = await card(config);
        const classes = [...(element.shadowRoot?.querySelector("ha-card")?.classList ?? [])];
        expect(classes.filter((name) => name.startsWith("numbers-"))).toEqual([look]);
    });

    it("tells how many commits follow a release where the sensor of unreleased work knows", async () => {
        const nodes = [
            { nameWithOwner: "matti/mailbox", defaultBranchRef: { compare: { aheadBy: 3 } } },
            { nameWithOwner: "matti/heating", defaultBranchRef: { compare: { aheadBy: 1 } } },
        ];
        const sensor = { entity_id: "sensor.unreleased", state: "1", last_changed: "", attributes: { nodes } };
        const hass = { ...HASS, states: { ...HASS.states, "sensor.unreleased": sensor } };
        const element = await card({ unreleased_entity: "sensor.unreleased" }, hass);
        const titles = [...(element.shadowRoot?.querySelectorAll(".version.unreleased") ?? [])].map((version) =>
            version.getAttribute("title"),
        );
        // The first is known only from the integration's own sensors, which give no number.
        expect(titles).toEqual(["Muutoksia tämän julkaisun jälkeen", "3 muutosta tämän julkaisun jälkeen"]);
    });

    it("puts the repos under their owners only when they have more than one", async () => {
        const mixed = await card({ repos: ["matti/heating", "example-org/aurora-card", "matti/mailbox"] });
        expect(owners(mixed)).toEqual(["example-org 1", "matti 2"]);
        expect(names(mixed)).toEqual(["aurora-card", "heating", "mailbox"]);
        const counts = [...(mixed.shadowRoot?.querySelectorAll(".owner .count") ?? [])].map((count) => count.getAttribute("title"));
        expect(counts).toEqual(["1 repo", "2 repoa"]);
        const mine = await card({ repos: ["matti/heating", "matti/mailbox"] });
        expect(owners(mine)).toEqual([]);
        expect(mine.shadowRoot?.querySelector(".full-name")?.getAttribute("title")).toBe("matti/heating");
    });

    it("groups the folded repos by their owners too", async () => {
        const element = await card({ fold_quiet: true });
        const slide = element.shadowRoot?.querySelector(".fold");
        expect(owners(element)).toEqual(["example-org 1", "matti 2", "matti 2"]);
        expect([...(slide?.querySelectorAll(".owner") ?? [])].map((owner) => text(owner.querySelector(".owner-name")))).toEqual(["matti"]);
    });

    it("colours stars, issues and pull requests only when there are some", async () => {
        const element = await card({ repos: ["matti/sauna_sensor", "matti/heating"] });
        const [heating, sauna] = [...(element.shadowRoot?.querySelectorAll(".numbers") ?? [])];
        // Issues, pull requests, stars, forks and watchers, the watchers uncoloured however many there are.
        const classes = (numbers: Element) => [...numbers.children].map((number) => number.classList[1] ?? "");
        expect(classes(heating)).toEqual(["zero", "pulls", "zero", "zero", ""]);
        expect(classes(sauna)).toEqual(["issues", "zero", "stars", "zero", ""]);
    });

    it("folds the repos with nothing to do into one line, which opens on a tap", async () => {
        const element = await card({ fold_quiet: true });
        expect(names(element)).toEqual(["aurora-card", "heating", "sauna_sensor", "lake-level", "mailbox"]);
        const slide = element.shadowRoot?.querySelector<HTMLElement>(".fold");
        expect(slide?.inert).toBe(true);
        expect(slide?.className).not.toContain("open");
        const fold = element.shadowRoot?.querySelector<HTMLButtonElement>(".quiet");
        expect(text(fold)).toBe("2 repoa ilman tehtävää");
        fold?.click();
        await element.updateComplete;
        expect(slide?.inert).toBe(false);
        expect(slide?.className).toContain("open");
        expect(fold?.getAttribute("aria-expanded")).toBe("true");
    });

    it("has no fold line when every repo has something to do", async () => {
        const element = await card({ fold_quiet: true, repos: ["matti/heating"] });
        expect(element.shadowRoot?.querySelector(".quiet")).toBeNull();
    });

    const MESSAGE = ".look-message-words, .look-ids > div";
    const messages = (element: GithubReposCard) => [...(element.shadowRoot?.querySelectorAll(MESSAGE) ?? [])].map(text);

    it("says over the repos which of those listed aren't followed", async () => {
        const english = { ...HASS, locale: { language: "en" }, language: "en" };
        const element = await card({ repos: ["matti/heating", "matti/nothing"] }, english);
        expect(messages(element)).toEqual(["Repository not found in the GitHub integration", "matti/nothing"]);
        expect(names(element)).toEqual(["heating"]);
        const two = await card({ repos: ["matti/heating", "matti/nothing", "matti/gone"] }, english);
        expect(messages(two)).toEqual(["2 repositories not found in the GitHub integration", "matti/nothing", "matti/gone"]);
    });

    it("says over the repos when the sensor of unreleased work is missing or has no answer", async () => {
        const withSensor = (state: string, attributes: Record<string, unknown>) => ({
            ...HASS,
            states: { ...HASS.states, "sensor.unreleased": { entity_id: "sensor.unreleased", state, last_changed: "", attributes } },
        });
        const said = async (hass: HomeAssistant) => messages(await card({ unreleased_entity: "sensor.unreleased" }, hass));
        expect(await said(HASS)).toEqual(["Julkaisemattomien muutosten sensoria ei löydy", "sensor.unreleased"]);
        expect(await said(withSensor("unavailable", {}))).toEqual(["Julkaisemattomia muutoksia ei voi lukea", "sensor.unreleased"]);
        expect(await said(withSensor("0", { nodes: [] }))).toEqual([]);
    });

    it("says it in place of the repos when none of them is followed", async () => {
        const element = await card({ repos: ["matti/nothing"], title: "Repos" });
        expect(messages(element)).toEqual(["Repoa ei löydy GitHub-integraatiosta", "matti/nothing"]);
        expect(element.shadowRoot?.querySelector("ha-card > .look-middle")).not.toBeNull();
        expect(element.shadowRoot?.querySelector(".list")).toBeNull();
    });

    it("says so when the integration follows nothing", async () => {
        const element = await card({}, fakeHass([]));
        expect(text(element.shadowRoot?.querySelector("ha-card > .look-message .look-message-words"))).toBe(
            "Lisää repot GitHub-integraatioon",
        );
    });

    it("doesn't ask to add repos when its own options left them all out", async () => {
        const element = await card({ repos: ["matti/heating"], exclude: ["matti/heating"] });
        expect(text(element.shadowRoot?.querySelector("ha-card > .look-message .look-message-words"))).toBe("Ei näytettäviä repoja");
    });

    it("draws a new configuration that comes in the same batch as an unrelated hass update", async () => {
        const element = await card({ title: "Vanha" });
        element.setConfig({ type: "custom:github-repos-card", title: "Uusi" });
        element.hass = { ...HASS, states: { ...HASS.states } };
        await element.updateComplete;
        expect(text(element.shadowRoot?.querySelector(".look-title"))).toBe("Uusi");
    });

    it("draws a header for a title, an icon or both", async () => {
        const header = async (config: Record<string, unknown>) => (await card(config)).shadowRoot?.querySelector(".look-header");
        expect((await header({ title: "Repos", icon: "mdi:github" }))?.querySelector(".look-disc ha-icon")?.getAttribute("icon")).toBe(
            "mdi:github",
        );
        expect((await header({ title: "Repos" }))?.querySelector(".look-disc")).toBeNull();
        // A title of only spaces is no title, so an icon alone is the header.
        const alone = await header({ title: " ", icon: "mdi:github" });
        expect(alone?.querySelector(".look-disc ha-icon")?.getAttribute("icon")).toBe("mdi:github");
        expect(alone?.querySelector(".look-title")).toBeNull();
        expect(await header({ title: " " })).toBeNull();
        expect(await header({})).toBeNull();
    });

    it("opens more-info on a tap when asked to", async () => {
        const element = await card({ tap: "more_info", repos: ["matti/mailbox", "matti/heating"] });
        let opened: unknown;
        element.addEventListener("hass-more-info", (event) => (opened = (event as CustomEvent).detail.entityId));
        [...(element.shadowRoot?.querySelectorAll<HTMLButtonElement>("button.repo") ?? [])].at(-1)?.click();
        expect(opened).toBe("sensor.github_matti_mailbox_viimeisin_julkaisu");
    });

    it("gives a card of one repo the standard actions once a tap doesn't open GitHub", async () => {
        const tap_action = { action: "navigate", navigation_path: "/code" };
        const one = { repos: ["matti/mailbox"], tap_action };
        expect((await card(one)).shadowRoot?.querySelector("a.repo")).not.toBeNull();
        const element = await card({ ...one, tap: "more_info" });
        let fired: unknown;
        element.addEventListener("hass-action", (event) => (fired = (event as CustomEvent).detail));
        element.shadowRoot?.querySelector<HTMLButtonElement>("button.repo")?.click();
        expect(fired).toEqual({ action: "tap", config: { entity: "sensor.github_matti_mailbox_viimeisin_julkaisu", tap_action } });
        const still = await card({ ...one, tap: "more_info", tap_action: { action: "none" } });
        expect(still.shadowRoot?.querySelector("div.repo")).not.toBeNull();
    });

    const oneOwner = { repos: ["matti/heating", "matti/mailbox"] };
    const plain = { show_issues: false, show_pull_requests: false, show_stars: false, show_forks: false, show_watchers: false };
    const styleOf = (element: GithubReposCard) => element.shadowRoot?.querySelector("ha-card")?.getAttribute("style") ?? "";

    // happy-dom lays nothing out, so the list starts 56 px down the card and is as tall as `height`, over 16 px of padding
    // and a 1 px border. The list takes four rows of 64 px at most.
    it.each<[string, number, string, string]>([
        ["on the whole rows its content needs", 150, "248px", ""],
        ["a fraction of a pixel over a row, on the next one", 111.4, "248px", ""],
        ["with a list past its limit, which gets what the whole row leaves over", 600, "376px", "303px"],
    ])("follows its content in a sections view %s", async (_name, height, card_, list_) => {
        const element = await card({ title: "Repos", grid_options: { rows: "auto" } }, HASS, "grid");
        const haCard = element.shadowRoot!.querySelector<HTMLElement>("ha-card")!;
        const list = haCard.querySelector<HTMLElement>(".list")!;
        haCard.getBoundingClientRect = () => ({ top: 0 }) as DOMRect;
        list.getBoundingClientRect = () => ({ top: 56, height }) as DOMRect;
        vi.spyOn(window, "getComputedStyle").mockReturnValue({ paddingBottom: "16px", borderBottomWidth: "1px" } as CSSStyleDeclaration);
        element["fillRows"]();
        vi.restoreAllMocks();
        expect(haCard.style.minHeight).toBe(card_);
        expect(list.style.maxHeight).toBe(list_);
    });

    it("leaves its height alone outside a sections view, and when held", async () => {
        for (const [config, layout] of [
            [{}, undefined],
            [{ rows: 4 }, "grid"],
            [{ grid_options: { rows: 4 } }, "grid"],
        ] as const) {
            const element = await card(config, HASS, layout);
            element["fillRows"]();
            expect(element.shadowRoot!.querySelector<HTMLElement>("ha-card")!.style.minHeight).toBe("");
        }
    });

    it.each<[string, Record<string, unknown>, string | undefined, string, string]>([
        ["follows its content, the list up to four rows", {}, undefined, "follows", "--github-repos-list: 256px"],
        ["follows its content, the list up to list_rows", { list_rows: 9 }, "grid", "follows", "--github-repos-list: 576px"],
        ["is held by its own rows", { rows: 4 }, undefined, "held", "height: 248px"],
        ["is held by its own height", { height: 300 }, "grid", "held", "height: 300px"],
        ["is held by the layout tab's rows", { grid_options: { rows: 4 } }, "grid", "held", "height: 100%"],
        ["is held by the older layout options' rows", { layout_options: { grid_rows: 4 } }, "grid", "held", "height: 100%"],
        [
            "isn't held by grid rows outside a sections view",
            { grid_options: { rows: 4 } },
            undefined,
            "follows",
            "--github-repos-list: 256px",
        ],
    ])("%s", async (_name, config, layout, mode, style) => {
        const element = await card({ title: "Repos", ...config }, HASS, layout);
        const classes = element.shadowRoot?.querySelector("ha-card")?.classList;
        expect(["held", "follows"].filter((name) => classes?.contains(name))).toEqual([mode]);
        expect(styleOf(element)).toBe(style);
    });

    it("asks a sections view for its own rows only when it has some", async () => {
        expect((await card()).getGridOptions()).toEqual({ columns: 12, min_columns: 9, max_columns: 12, min_rows: 2 });
        expect((await card({ rows: 5 })).getGridOptions()).toEqual({ columns: 12, min_columns: 9, max_columns: 12, min_rows: 2, rows: 5 });
    });

    // A name of 200 px, numbers of 150 px and a version of 56 px, with two gaps of 10 px, in a row padded by 6 px a side.
    it.each([
        ["one line when every repo fits", 438, true],
        ["two lines when one is a pixel short", 437, false],
    ])("chooses %s, and puts back what it changed to measure", async (_name, row, oneLine) => {
        const element = await card({ ...oneOwner, title: "Repos" });
        const list = element.shadowRoot!.querySelector<HTMLElement>(".list")!;
        Object.defineProperty(list, "clientWidth", { value: row, configurable: true });
        const widths: Record<string, number> = { repo: row, name: 200, numbers: 150, version: 56 };
        vi.spyOn(window, "getComputedStyle").mockImplementation(
            (part) =>
                ({ width: `${widths[(part as Element).classList[0]]}px`, paddingLeft: "6px", paddingRight: "6px" }) as CSSStyleDeclaration,
        );
        const choices = [];
        for (let i = 0; i < 4; i++) {
            element["measure"]();
            await element.updateComplete;
            choices.push(element["oneLine"]);
        }
        vi.restoreAllMocks();
        expect(choices).toEqual([oneLine, oneLine, oneLine, oneLine]);
        // What the measuring laid out is put back.
        expect(list.classList.contains("as-one")).toBe(false);
        expect(list.querySelector<HTMLElement>(".name")?.style.cssText).toBe("");
    });

    it("tightens its padding when it is measured under 400 px wide, in the frame after an update", async () => {
        const frames: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => frames.push(callback));
        vi.stubGlobal("cancelAnimationFrame", () => undefined);
        try {
            const element = await card({ ...oneOwner, title: "Repos" });
            const narrow = () => element.shadowRoot!.querySelector("ha-card")!.classList.contains("narrow");
            for (const [width, expected] of [
                [399, true],
                [400, false],
            ] as const) {
                Object.defineProperty(element.shadowRoot!.querySelector("ha-card")!, "offsetWidth", { value: width, configurable: true });
                element.requestUpdate();
                await element.updateComplete;
                while (frames.length) {
                    frames.splice(0).forEach((frame) => frame(0));
                    await element.updateComplete;
                }
                expect(narrow()).toBe(expected);
            }
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it("marks a card with no numbers, whose repos are one line anyway", async () => {
        const bare = (element: GithubReposCard) => element.shadowRoot?.querySelector("ha-card")?.classList.contains("bare");
        expect(bare(await card(oneOwner))).toBe(false);
        expect(bare(await card({ ...oneOwner, ...plain }))).toBe(true);
    });

    it("is measured again when it comes back to the page, such as from another view", async () => {
        const watched = new Set<Element>();
        let measured = 0;
        vi.stubGlobal(
            "ResizeObserver",
            class {
                observe(target: Element) {
                    watched.add(target);
                }
                unobserve(target: Element) {
                    watched.delete(target);
                }
                disconnect() {
                    watched.clear();
                }
            },
        );
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
            measured++;
            callback(0);
            return measured;
        });
        vi.stubGlobal("cancelAnimationFrame", () => undefined);
        try {
            const element = await card({ ...oneOwner }, HASS, "grid");
            expect(watched.has(element.shadowRoot!.querySelector("ha-card")!)).toBe(true);
            element.remove();
            expect(watched.size).toBe(0);
            const before = measured;
            document.body.append(element);
            await element.updateComplete;
            expect(watched.has(element.shadowRoot!.querySelector("ha-card")!)).toBe(true);
            expect(measured).toBeGreaterThan(before);
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it("puts the title and the messages before the repos, and has no list with no repos", async () => {
        const element = await card({ title: "Repos", repos: ["matti/heating", "matti/nothing"] });
        const haCard = element.shadowRoot!.querySelector("ha-card")!;
        expect([...haCard.children].map((child) => child.classList[0])).toEqual(["look-header", "look-message", "list"]);
        expect(haCard.querySelector(".list > .repo")).not.toBeNull();
        const empty = await card({ title: "Repos", repos: ["matti/nothing"] });
        expect([...empty.shadowRoot!.querySelector("ha-card")!.children].map((child) => child.classList[0])).toEqual([
            "look-header",
            "look-message",
        ]);
    });

    it("fades the edge its list runs past, and hides the scrollbar when asked to", async () => {
        const fades = async (config: Record<string, unknown>) => {
            const element = await card(config);
            const list = element.shadowRoot!.querySelector<HTMLElement>(".list")!;
            Object.defineProperty(list, "scrollHeight", { value: 600, configurable: true });
            Object.defineProperty(list, "clientHeight", { value: 200, configurable: true });
            element.requestUpdate();
            await element.updateComplete;
            return [...list.classList].filter((name) => name.startsWith("fade") || name === "scroll-hidden");
        };
        expect(await fades({})).toEqual(["fades", "fade-bottom"]);
        expect(await fades({ hide_scrollbar: true })).toEqual(["fades", "scroll-hidden", "fade-bottom"]);
    });

    it("draws a change of layout that comes in the same batch as an unrelated hass update", async () => {
        const element = await card({ grid_options: { rows: 4 } });
        expect(styleOf(element)).toBe("--github-repos-list: 256px");
        element.layout = "grid";
        element.hass = { ...HASS, states: { ...HASS.states } };
        await element.updateComplete;
        expect(styleOf(element)).toBe("height: 100%");
    });

    const config = (extra: Record<string, unknown>) => ({ type: "custom:github-repos-card", ...extra }) as never;

    it("refuses lists that aren't lists of names", () => {
        const element = document.createElement("github-repos-card");
        expect(() => element.setConfig(config({ repos: "matti/heating" }))).toThrow();
        expect(() => element.setConfig(config({ exclude: [1] }))).toThrow();
        expect(() => element.setConfig(config({ unreleased_entity: 5 }))).toThrow();
    });

    it("refuses a value of the wrong kind, and names the option", () => {
        const element = document.createElement("github-repos-card");
        // A quoted "false" would hide the scrollbar, fold the repos and keep a column that was switched off.
        for (const option of ["hide_scrollbar", "fold_quiet", "show_stars", "todo_issues"]) {
            expect(() => element.setConfig(config({ [option]: "false" }))).toThrow(`${option} has a value of the wrong kind`);
        }
        expect(() => element.setConfig(config({ title: 5 }))).toThrow("title has");
        expect(() => element.setConfig(config({ icon: {} }))).toThrow("icon has");
        expect(() => element.setConfig(config({ title: " ", fold_quiet: false, show_stars: null }))).not.toThrow();
    });

    it("names the options of 1.x a configuration still has", () => {
        const element = document.createElement("github-repos-card");
        const old = { height_mode: "max", max_height: 400, row_step: "half", scroll_indicator: "fade" };
        expect(() => element.setConfig(config(old))).toThrow("height_mode, max_height, row_step, scroll_indicator");
        expect(() => element.setConfig(config({ row_step: null }))).toThrow("row_step");
    });

    it("refuses rows and a height under its least, a list of no rows, an unknown look and an unknown tap", () => {
        const element = document.createElement("github-repos-card");
        const error = (key: string, min = "") => translate(browserLanguage(), key).replace("{min}", min);
        expect(() => element.setConfig(config({ rows: 1 }))).toThrow(error("common.invalid_rows", "2"));
        expect(() => element.setConfig(config({ height: 119 }))).toThrow(error("common.invalid_height", "120"));
        expect(() => element.setConfig(config({ list_rows: 0 }))).toThrow(error("common.invalid_list_rows"));
        expect(() => element.setConfig(config({ numbers_look: "boxes" }))).toThrow(error("common.invalid_numbers_look"));
        expect(() => element.setConfig(config({ tap: "moreinfo" }))).toThrow(error("common.invalid_tap"));
        // The card speaks its viewer's language, and a language left in the config is ignored.
        expect(() => element.setConfig(config({ language: "fi" }))).not.toThrow();
        // Left empty in YAML, each is unset.
        expect(() => element.setConfig(config({ rows: null, height: null, list_rows: null, numbers_look: null }))).not.toThrow();
        expect(() => element.setConfig(config({ rows: 2, height: 120, list_rows: 1, numbers_look: "tiles" }))).not.toThrow();
    });

    it("redraws for a change in a GitHub sensor and ignores the rest of the house", async () => {
        const element = await card();
        const render = vi.spyOn(element as unknown as { render: () => unknown }, "render");
        const other: HomeAssistant = {
            ...HASS,
            states: { ...HASS.states, "sensor.sauna": { entity_id: "sensor.sauna", state: "80", last_changed: "", attributes: {} } },
        };
        element.hass = other;
        await element.updateComplete;
        expect(render).not.toHaveBeenCalled();
        const id = "sensor.github_matti_heating_vetopyynnot";
        element.hass = { ...other, states: { ...other.states, [id]: { ...other.states[id]!, state: "3" } } };
        await element.updateComplete;
        expect(render).toHaveBeenCalledTimes(1);
        const heating = element.shadowRoot?.querySelectorAll(".numbers")[1];
        expect(text(heating?.children[1])).toBe("3");
    });
});
