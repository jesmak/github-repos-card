import type { NumberKey, NumbersLook, Tap } from "./const";
import type { ActionConfig, LovelaceCardConfig } from "./hass";
import type { SizeConfig } from "./list-size";

export interface GithubReposCardConfig extends LovelaceCardConfig, SizeConfig {
    title?: string;
    /** An icon before the title. */
    icon?: string;
    /** Only these repos, as `owner/repo`. */
    repos?: string[];
    /** All but these, as `owner/repo`. */
    exclude?: string[];
    show_issues?: boolean;
    show_pull_requests?: boolean;
    show_merged_pull_requests?: boolean;
    show_discussions?: boolean;
    show_stars?: boolean;
    show_forks?: boolean;
    show_watchers?: boolean;
    show_downloads?: boolean;
    fold_quiet?: boolean;
    todo_issues?: boolean;
    todo_pull_requests?: boolean;
    todo_unreleased?: boolean;
    /** A sensor that knows the repos' branches of unreleased work, for repos whose default branch only moves at a release. */
    unreleased_entity?: string;
    /** With one repo in `repos`, `more_info` leaves the repo to the three standard actions below, which nothing else reads. */
    tap?: Tap;
    tap_action?: ActionConfig;
    hold_action?: ActionConfig;
    double_tap_action?: ActionConfig;
    numbers_look?: NumbersLook;
    /** Set in YAML only, for a kiosk: the list shows only its fading edges, and no scrollbar. */
    hide_scrollbar?: boolean;
}

/** One followed repo, put together from its device's sensors. */
export interface Repo {
    owner: string;
    name: string;
    /** `owner/repo`, as the device is named. */
    fullName: string;
    url: string;
    /** The latest release's tag, none when the repo has no release. */
    version?: string;
    /** The repo has commits after its release: on the default branch after the newest tag, or on its branch of unreleased work. */
    unreleased: boolean;
    /** How many commits that is, where the sensor of unreleased work knows the repo. */
    commits?: number;
    /** A number is missing when its sensor is unavailable or disabled. */
    numbers: Partial<Record<NumberKey, number>>;
    /** The sensor more-info opens on a tap. */
    entity: string;
}
