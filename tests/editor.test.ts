import { describe, expect, it } from "vitest";

import "../src/editor";
import type { GithubReposCardEditor } from "../src/editor";
import type { GithubReposCardConfig } from "../src/types";
import { fakeHass } from "./fixture";

describe("the card's editor", () => {
    // Home Assistant's form hands back all of its data, the defaults it was shown included.
    it("keeps only what differs from the defaults, and what the form doesn't show", async () => {
        const editor = document.createElement("github-repos-card-editor") as GithubReposCardEditor;
        editor.setConfig({ type: "custom:github-repos-card", height: 300 } as GithubReposCardConfig);
        editor.hass = fakeHass([{ fullName: "matti/mailbox", release: "v1.0.0" }]);
        document.body.append(editor);
        await editor.updateComplete;
        let saved: unknown;
        editor.addEventListener("config-changed", (event) => (saved = (event as CustomEvent).detail.config));
        const value = {
            type: "custom:github-repos-card",
            height: 300,
            title: "",
            repos: [],
            show_issues: true,
            show_stars: false,
            fold_quiet: false,
            todo_unreleased: true,
            tap: "github",
            numbers_look: "plain",
            list_rows: 4,
        };
        const form = editor.shadowRoot!.querySelector("ha-form")!;
        form.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
        expect(saved).toEqual({ type: "custom:github-repos-card", height: 300, show_stars: false });
        form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...value, numbers_look: "tiles", list_rows: 9 } } }));
        expect(saved).toEqual({ type: "custom:github-repos-card", height: 300, show_stars: false, numbers_look: "tiles", list_rows: 9 });
        editor.remove();
    });

    it("offers the followed repos, read again when the registry changes", async () => {
        const editor = document.createElement("github-repos-card-editor") as GithubReposCardEditor;
        editor.setConfig({ type: "custom:github-repos-card" } as GithubReposCardConfig);
        editor.hass = fakeHass([{ fullName: "matti/mailbox" }]);
        document.body.append(editor);
        await editor.updateComplete;
        const options = () => {
            const form = editor.shadowRoot!.querySelector("ha-form") as unknown as {
                schema: { name: string; selector?: { select?: { options: string[] } } }[];
            };
            return form.schema.find((entry) => entry.name === "repos")?.selector?.select?.options;
        };
        expect(options()).toEqual(["matti/mailbox"]);
        editor.hass = fakeHass([{ fullName: "matti/mailbox" }, { fullName: "matti/weather" }]);
        await editor.updateComplete;
        expect(options()).toEqual(["matti/mailbox", "matti/weather"]);
        editor.remove();
    });

    it("is one column, and leaves out the settings of a part that isn't shown", async () => {
        const names = async (config: Record<string, unknown>) => {
            const editor = document.createElement("github-repos-card-editor") as GithubReposCardEditor;
            editor.setConfig({ type: "custom:github-repos-card", ...config } as GithubReposCardConfig);
            editor.hass = fakeHass([]);
            document.body.append(editor);
            await editor.updateComplete;
            const form = editor.shadowRoot!.querySelector("ha-form") as unknown as {
                schema: { name: string; type?: string; schema?: { name: string }[] }[];
            };
            editor.remove();
            expect(form.schema.some((entry) => entry.type === "grid" || entry.schema?.some((inner) => "type" in inner))).toBe(false);
            return form.schema.flatMap((entry) => (entry.schema ?? [entry]).map((inner) => inner.name));
        };
        const shown = await names({ fold_quiet: true });
        expect(shown).toContain("numbers_look");
        expect(shown).toContain("todo_issues");
        const none = { show_issues: false, show_pull_requests: false, show_stars: false, show_forks: false, show_watchers: false };
        const hidden = await names(none);
        expect(hidden).not.toContain("numbers_look");
        expect(hidden).not.toContain("todo_issues");
        expect(shown).toContain("list_rows");
        expect(await names({ grid_options: { rows: 4 } })).not.toContain("list_rows");
        expect(await names({ rows: 4 })).not.toContain("list_rows");
        expect(shown).toContain("icon");
    });

    it("has a switch for GitHub and the actions with one repo, and one choice without them with several", async () => {
        const editor = document.createElement("github-repos-card-editor") as GithubReposCardEditor;
        editor.hass = fakeHass([]);
        document.body.append(editor);
        let saved: GithubReposCardConfig | undefined;
        editor.addEventListener("config-changed", (event) => (saved = (event as CustomEvent).detail.config));
        const form = async (config: Record<string, unknown>) => {
            editor.setConfig({ type: "custom:github-repos-card", ...config } as GithubReposCardConfig);
            await editor.updateComplete;
            return editor.shadowRoot!.querySelector("ha-form") as unknown as HTMLElement & {
                schema: { name: string }[];
                data: Record<string, unknown>;
            };
        };
        const last = (schema: { name: string }[]) => schema.slice(-2).map(({ name }) => name);
        const tap_action = { action: "none" };

        const on = await form({ repos: ["matti/a"] });
        expect(last(on.schema)).toEqual(["list_rows", "open_github"]);
        on.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...on.data, open_github: false } } }));
        expect(saved).toEqual({ type: "custom:github-repos-card", repos: ["matti/a"], tap: "more_info" });

        const off = await form({ repos: ["matti/a"], tap: "more_info", tap_action });
        expect(last(off.schema)).toEqual(["open_github", "interactions"]);
        off.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...off.data, open_github: true } } }));
        expect(saved).toEqual({ type: "custom:github-repos-card", repos: ["matti/a"], tap_action });

        const several = await form({ repos: ["matti/a", "matti/b"], tap: "more_info", tap_action });
        expect(last(several.schema)).toEqual(["list_rows", "tap"]);
        several.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...several.data, title: "Repos" } } }));
        expect(saved).toEqual({ type: "custom:github-repos-card", title: "Repos", repos: ["matti/a", "matti/b"], tap: "more_info" });
        editor.remove();
    });
});
