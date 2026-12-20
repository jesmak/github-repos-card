# GitHub repos card

Home Assistant dashboard card for the repositories the GitHub integration follows, with their versions, issues, pull
requests and unreleased commits at a glance.

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<p>
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/folded-light.png#gh-light-mode-only" width="400" alt="Four repositories with something to do in their two owners' panels, each with its numbers spread across the line under its name, two of them with commits after their latest release, and the four quiet ones folded into one line">
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/folded-dark.png#gh-dark-mode-only" width="400" alt="Four repositories with something to do in their two owners' panels, each with its numbers spread across the line under its name, two of them with commits after their latest release, and the four quiet ones folded into one line">
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/all-light.png#gh-light-mode-only" width="400" alt="Seven repositories of one owner under a title with an icon, each on one line with its issues, pull requests, stars, forks and watchers in columns and its version at the right edge">
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/all-dark.png#gh-dark-mode-only" width="400" alt="Seven repositories of one owner under a title with an icon, each on one line with its issues, pull requests, stars, forks and watchers in columns and its version at the right edge">
</p>

## What is it?

A custom card for the repositories you follow with Home Assistant's own
[GitHub integration](https://www.home-assistant.io/integrations/github/). Each repository has its name, the latest
release's version and its numbers, open issues and pull requests, stars, forks and watchers, in columns that line up
down the list. Repositories of more than one owner come in a panel for each owner.

The version turns orange when the default branch has commits after the latest release, so you see at a glance which
repositories have work waiting to be released. With folding on, the repositories that need something, an open issue,
an open pull request or unreleased commits, come first, and the quiet ones fold into one line.

The card reads the integration's sensors and makes no calls to GitHub of its own. It finds them by their device and
their kind, not by their entity ids, so it works whatever language Home Assistant names them in.

## Installation

### With the Marketplace

1. Open Settings › Marketplace and search for GitHub repos card
2. Open it and choose Install
3. Refresh your browser

### Manual

1. Take `dist/github-repos-card.js` from the source code of the [latest release][releases] and copy it to the
   `config/www` folder of your Home Assistant installation
2. In Home Assistant settings, open dashboards, click the three dots at the top right and open resources
3. Add a new resource with the path `/local/github-repos-card.js` and type JavaScript
4. Refresh your browser

The card needs the GitHub integration, set up with the repositories you want to see.

## Options

| Name                        | Type    | Description                                                                                                                                                                     | Default     |
| --------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `type`                      | string  | `custom:github-repos-card`                                                                                                                                                      | required    |
| `title`                     | string  | Shown at the top of the card                                                                                                                                                    |             |
| `icon`                      | string  | An icon before the title, or alone in the header when the card has no title                                                                                                     |             |
| `repos`                     | list    | Only these repositories, as `owner/repo`                                                                                                                                        | all         |
| `exclude`                   | list    | Repositories left out, as `owner/repo`                                                                                                                                          |             |
| `show_issues`               | boolean | The open issues column                                                                                                                                                          | `true`      |
| `show_pull_requests`        | boolean | The open pull requests column                                                                                                                                                   | `true`      |
| `show_merged_pull_requests` | boolean | The merged pull requests column                                                                                                                                                 | `false`     |
| `show_discussions`          | boolean | The discussions column                                                                                                                                                          | `false`     |
| `show_stars`                | boolean | The stars column                                                                                                                                                                | `true`      |
| `show_forks`                | boolean | The forks column                                                                                                                                                                | `true`      |
| `show_watchers`             | boolean | The watchers column                                                                                                                                                             | `true`      |
| `show_downloads`            | boolean | The column of the latest release's downloads                                                                                                                                    | `false`     |
| `fold_quiet`                | boolean | Fold the repositories with nothing to do into one line that opens on a tap                                                                                                      | `false`     |
| `todo_issues`               | boolean | An open issue is something to do                                                                                                                                                | `true`      |
| `todo_pull_requests`        | boolean | An open pull request is something to do                                                                                                                                         | `true`      |
| `todo_unreleased`           | boolean | Commits after the latest release are something to do                                                                                                                            | `true`      |
| `unreleased_entity`         | string  | A sensor that tells which repositories have unreleased commits on a development branch, [described below](#unreleased-work-on-a-development-branch)                             |             |
| `tap`                       | string  | What a tap on a repository does, `github` to open it on GitHub or `more_info`. With one repository in `repos`, `more_info` leaves it to the three actions below ([Taps](#taps)) | `github`    |
| `tap_action`                | action  | What a tap does on a card of one repository                                                                                                                                     | `more-info` |
| `hold_action`               | action  | What a long press does on a card of one repository                                                                                                                              | `none`      |
| `double_tap_action`         | action  | What a double tap does on a card of one repository                                                                                                                              | `none`      |
| `numbers_look`              | string  | How the numbers are set off in their columns. `plain` only centres each in its column, `rules` draws a thin rule between the columns, `tiles` puts each number on a tile        | `plain`     |
| `list_rows`                 | number  | The list's greatest height in rows of a sections view, 1 or more, while the card's height follows its content ([Sizes](#sizes)). A longer list scrolls                          | `4`         |

### Options set in YAML only

These are for a dashboard fitted by hand, such as a wall display. The visual editor leaves them as they are.

| Name             | Type    | Description                                                                                                                                                                                    | Default |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `rows`           | number  | Holds the card to this many rows of a sections view, 2 or more, where there is no layout tab to do it, such as a masonry or panel view or a stack. Rows set in the layout tab are used instead |         |
| `height`         | number  | Holds the card to this many pixels instead, 120 or more, for a dashboard fitted by the pixel. `rows` is used instead when both are set                                                         |         |
| `hide_scrollbar` | boolean | Hides the list's scrollbar. The list still fades at the edge where it runs on                                                                                                                  | `false` |

## What it shows

Repositories are in alphabetical order by name. When they have more than one owner, each owner has a panel with its
name and the number of its repositories, the owners in alphabetical order and each one's repositories under its name.
The quiet ones folded away are grouped the same way inside the fold. When every repository has the same owner, the card shows no
owner at all, and the full name is in the tooltip.

The version is the latest release's tag. It turns orange when the default branch has commits after the newest tag.
The GitHub integration gives the commit of the newest tag only, not of the latest release, so a repository that tags
without releasing is compared with its newest tag. The newest tag can be on any branch, so in a repository whose
newest tag is on a maintenance or beta branch the version stays orange. A repository with no release shows no version.
A repository whose default branch only moves at a release never turns orange this way, and needs
[a sensor of its own](#unreleased-work-on-a-development-branch). For the repositories that sensor knows, the version's
tooltip tells how many commits there are after the release.

Stars are gold, open issues green and open pull requests purple when there are some. A number that is zero or missing is dimmed.
A number whose sensor is disabled or unavailable shows as a dash. Numbers of a thousand or more are shortened,
such as 1.2K.

With folding on, a repository whose numbers are all unknown, as when the integration can't reach GitHub, is never
folded away, so an outage doesn't pass for nothing to do.

When the integration doesn't follow a repository listed in `repos`, a line at the top of the card says so, with the
name behind its info button, so a typo doesn't go unnoticed.

### Taps

A tap on a repository opens it on GitHub, or with `tap: more_info` its details in Home Assistant. On a card with only
one repository in `repos`, `tap: more_info` gives it `tap_action`, `hold_action` and `double_tap_action`, Home
Assistant's own [actions](https://www.home-assistant.io/dashboards/actions/), where a tap opens the details until you
set another. In the visual editor such a card has a switch for opening GitHub, and the actions show while it is off. A
card with several repositories, or with no `repos`, doesn't read the actions, and saving it in the visual editor removes
them.

The integration gives no dates, so the card can't show how long ago something was released. CI status and HACS
downloads would need calls to GitHub of the card's own, so it shows neither.

## Unreleased work on a development branch

In a repository where work is committed to a development branch and the default branch is moved only at a release, the
default branch never has commits after the newest tag. The GitHub integration has sensors for the default branch alone,
so the card can't see the other branch and the version stays as it is, whatever waits to be released.

A RESTful sensor fills the gap. It asks GitHub, in one call, how many commits each of your repositories' `dev` branch
is ahead of its default branch. Add it to `configuration.yaml`:

```yaml
rest:
  - resource: https://api.github.com/graphql
    method: POST
    scan_interval: 1800
    headers:
      Authorization: !secret github_graphql_token
      Content-Type: application/json
    payload: >-
      {"query": "{ viewer { repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC) {
      nodes { nameWithOwner defaultBranchRef { compare(headRef: \"dev\") { aheadBy } } } } } }"}
    sensor:
      - name: GitHub unreleased
        unique_id: github_unreleased
        value_template: >-
          {{ value_json.data.viewer.repositories.nodes | selectattr('defaultBranchRef')
          | selectattr('defaultBranchRef.compare')
          | selectattr('defaultBranchRef.compare.aheadBy', 'gt', 0) | list | count }}
        json_attributes_path: $.data.viewer.repositories
        json_attributes:
          - nodes
```

And the token to `secrets.yaml`, with the word `Bearer` before it:

```yaml
github_graphql_token: Bearer github_pat_…
```

GitHub's GraphQL API answers only with a token. Create a fine-grained personal access token in GitHub's developer
settings, with access to public repositories and no permissions added, which is enough for the query above. Then
restart Home Assistant and choose the sensor as `unreleased_entity` in the card's editor.

The sensor's state is the number of repositories with unreleased commits, and its `nodes` attribute is GitHub's answer
as it came, which is what the card reads. A repository the sensor compares turns orange when its `dev` branch is ahead
of its default branch, and only then. A repository with no `dev` branch, or one that isn't yours, is compared with its
newest tag as before, so repositories of both kinds work on the same card. When the sensor is missing or has no answer,
as after the token has expired, a line at the top of the card says so, and every repository is compared with its newest
tag.

The query covers your first 100 public repositories. For a branch with another name, change `dev` in the query. For
private repositories too, leave `privacy: PUBLIC` out and give the token access to them.

## Sizes

In a sections view the card takes a whole section by default, 12 columns, which is also its greatest width, and can be
made as narrow as three quarters of one. A name that doesn't fit wraps rather than being cut, as a name cut short could
be another repository. The title keeps to one line, cut short with an ellipsis when it is longer, with the whole title
as a tooltip. Below 400 pixels the card's padding is smaller.

When the card is wide enough for every repository's name, numbers and version on one line, every repository takes one
line, with the version at the right edge of the card. Otherwise every one takes two, the name and the version on the
first and the numbers on the second, so the lines are all of a height. With no numbers shown a repository is one line
at any width.

The number columns are all of one width. On one line each is as wide as the widest number on the card needs, so one
large number widens them all. On two lines they share the card's width evenly, and go to a line more only when a
column would be narrower than the widest number.

`numbers_look` sets the columns off from each other. `plain` is in the pictures above, `rules` and `tiles` are these:

<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/rules-light.png#gh-light-mode-only" width="490" alt="Three repositories on one line each, with a thin rule between the columns of numbers">
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/rules-dark.png#gh-dark-mode-only" width="490" alt="Three repositories on one line each, with a thin rule between the columns of numbers">

<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/tiles-light.png#gh-light-mode-only" width="490" alt="Three repositories on one line each, with every number on a tile of its own">
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/tiles-dark.png#gh-dark-mode-only" width="490" alt="Three repositories on one line each, with every number on a tile of its own">

The card's height follows its content, as long as nothing holds it. The list grows to `list_rows` rows of a sections
view, four by default, and scrolls from there on. A repository on two lines takes one such row and a repository on one
line half of one, so four rows hold eight repositories on one line. In a sections view the card always ends on a whole
row.

The card is held to a height by rows set in the layout tab of a sections view, two at least, or by `rows` where there
is no layout tab. Then it is that tall whatever it shows, the title and the messages stay in view, and the list has the
room the rest leaves. `list_rows` has no say then, and the visual editor leaves it out. Outside a sections view a row is 56 pixels with 8 pixels between two, so two rows are 120 pixels.

<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/narrow-light.png#gh-light-mode-only" width="250" alt="Four repositories in two owners' panels on a narrow card, each with its version beside its name and its numbers on two lines under them">
<img src="https://raw.githubusercontent.com/jesmak/github-repos-card/main/docs/images/narrow-dark.png#gh-dark-mode-only" width="250" alt="Four repositories in two owners' panels on a narrow card, each with its version beside its name and its numbers on two lines under them">

## Upgrading from 1.x

A card with `height_mode`, `max_height`, `row_step` or `scroll_indicator` shows an error that names them until they are
removed.

- **`height_mode: max` with `max_height`** becomes `list_rows`, the list's greatest height in rows of 64 pixels. The
  card still follows its content.
- **`height_mode: fixed` with `height`** keeps its `height`, from 120 pixels up, once `height_mode` is removed. Rows in
  the layout tab of a sections view, or `rows` elsewhere, do the same in whole rows, where a row is 64 pixels less the
  last one's 8. A card that had `height: 312` is as tall with `rows: 5`.
- **`height_mode: auto`**, or no height at all, now has a limit. The card still follows its content, but its list
  scrolls past `list_rows` rows, four by default. A card that showed more repositories than that needs a larger
  `list_rows` to show them all at once.
- **`row_step`** has nothing in its place. The card ends on whole rows.
- **`scroll_indicator: fade`** becomes `hide_scrollbar: true`. The other two values have nothing in their place, as the
  list now always fades its edge and shows its scrollbar.
- **`language`** is gone and is ignored when left in. The card speaks its viewer's language, as Home Assistant does.

The number columns are now all of one width, so a card with one large number may put its repositories on two lines
where it had them on one.

## Colours

The colours can be changed in a theme:

| Variable                          | Default                      |
| --------------------------------- | ---------------------------- |
| `--github-repos-stars-color`      | `#bf8700`                    |
| `--github-repos-issues-color`     | `#2da44e`                    |
| `--github-repos-pulls-color`      | `#8957e5`                    |
| `--github-repos-unreleased-color` | `--warning-color`, `#ffa600` |

## Examples

### Everything the integration follows

```yaml
type: custom:github-repos-card
```

### Only what needs doing in view

```yaml
type: custom:github-repos-card
title: Code
fold_quiet: true
exclude:
  - home-assistant/core
```

### A few repositories, issues and pull requests only

```yaml
type: custom:github-repos-card
title: Integrations
repos:
  - matti/lake_level
  - matti/sauna_sensor
show_stars: false
show_forks: false
show_watchers: false
```

## Data

Everything the card shows comes from the sensors of Home Assistant's
[GitHub integration](https://www.home-assistant.io/integrations/github/), which polls GitHub's API. The card itself
fetches nothing.

## Translating

The card's texts are in `src/localize/languages/`, one JSON file per language, named by its language code, such as
`en.json` and `fi.json`. To add a language, copy `en.json` to the new language's code, such as `sv.json`, and translate
the values. A file may name a region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the
language alone (`pt.json`), and then to English. Nothing else needs changing. The card finds the file by itself and uses
it when Home Assistant is set to that language. A text left out falls back to English.

## Development

Requires Node 22.13 or newer.

```
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `dist/github-repos-card.js`, which is
the file the Marketplace installs and is committed to the repository.

| Path                       | What it contains                                                           |
| -------------------------- | -------------------------------------------------------------------------- |
| `src/github-repos-card.ts` | The card itself                                                            |
| `src/editor.ts`            | The visual editor                                                          |
| `src/repos.ts`             | Finding the repositories in the integration's sensors, sorting and folding |
| `src/localize/languages/`  | The card's texts, one JSON file per language                               |
| `docs/screenshots.json`    | The made-up data the README's screenshots are taken from                   |
| `tests/`                   | Tests, run with vitest                                                     |

## Contributing

Pull requests are welcome. Open them against the `dev` branch, where the work for the next release is collected.
`main` holds the latest release and moves only when a new one is made, so this README always describes the released
version.

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

<a href="https://www.buymeacoffee.com/jesmak"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-black.png" height="40" alt="Buy me a coffee"></a>

## Thanks

To benct, whose [lovelace-github-entity-row](https://github.com/benct/lovelace-github-entity-row) showed these numbers
on dashboards long before this card.

## License

MIT, see [LICENSE](LICENSE).

[releases-shield]: https://img.shields.io/github/release/jesmak/github-repos-card.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/github-repos-card?style=for-the-badge
[releases]: https://github.com/jesmak/github-repos-card/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/github-repos-card/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Default-green.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=github-repos-card&category=plugin
[license-shield]: https://img.shields.io/github/license/jesmak/github-repos-card.svg?style=for-the-badge
