# Changelog

All notable changes to `@casoon/pages-theme` are listed here. The theme follows
[Semantic Versioning](https://semver.org/): while it is 0.x, a minor version may change what a
site renders.

## [Unreleased]

## [0.30.4] - 2026-12-19

### Changed

- **AnchorGrid:** the cards follow the CASOON design: all alike with a thin line, the label in
  mono and the arrow in the accent, instead of white, black and teal cards with white edges.
- **Section labels:** `cp-label` (above `AnchorGrid` and `Flow`) is an eyebrow with a short
  accent line, like the hero's, instead of a dot.

### Fixed

- **Split:** with `media="wide"`, a code block with a long line scrolls inside its block instead
  of making the page wider than the phone screen.
- **CallToAction:** the section after the band, such as `Faq`, no longer starts right at its
  edge.

## [0.30.3] - 2026-12-18

### Fixed

- **Hero:** links in the caption under the visual are underlined again, as before 0.30.0; in running text a link needs more than its colour (axe `link-in-text-block`).

## [0.30.2] - 2026-12-18

### Fixed

- **Layout:** sections a project builds itself with `max-width: var(--max)` line up with the theme's sections again. Since 0.30.0 they stood indented; `--max` is now the content column for blocks with 24 px inner padding.

## [0.30.1] - 2026-12-18

### Fixed

- **DotArt:** project sites build again. 0.30.0 imported `sharp` into every page, which a site without its own `sharp` cannot resolve; it now loads only for picture layers, from the theme's own dependencies.

## [0.30.0] - 2026-12-18

### Added

- **Bento:** cards of unequal weight for the parts of a project, each with one visual: a screenshot, narrowing steps, tags or one large figure.
- **Quote:** one quote about the project with its linked source, and a wall of the places that mention it.
- **Elements:** `elements: true` adds `/elements/`, the theme's catalogue of its components: grouped by job, rated, filterable without script, and a page per component with the live component, the code for the example and its props. The starter turns it on for the theme's own site only.
- **Elements:** the package ships `ELEMENTS.md`, the same catalogue as text: components by need, rating, use, avoid and an example each, for picking components when building a project page.
- **DotArt:** a picture of what the project does, drawn as dots in the theme's colours from dot maps or picture files; its layers move apart with the mouse and on scroll.
- **Hero:** `layout="stage"`: title and lead, the install commands beside the buttons, then one picture across the column (`art` slot).
- **Transform:** real output twice, raw in a terminal and as a page in a browser window with one line selected and a copy button, an arrow of dots between them and tabs for several examples.

### Changed

- **Design:** the theme follows the CASOON design system: turquoise accent on a cool light ground (warm dark ground in the dark theme), Source Sans 3 for text instead of Inter, light Onest display headings, and lines instead of hard shadows.
- **Design:** one type scale for all components (`--text-xs` to `--text-lg`, `--h-card`, display tokens `--h-display`, `--h-section`, `--h-sub`); labels are 12 px at least.
- **Design:** every section of the start page shares one content column, so left edges line up from the hero to the footer.
- **Button:** the primary button is a dark pill (light in the dark theme), the secondary one an outlined pill; the header link to the repository follows the primary.
- **Hero:** the eyebrow is a short accent line with mono text; the output sits in a quiet frame with a hairline instead of the turning arc.
- **LinkRow:** links in the accent colour, the one way-on link style of the theme.
- **Starter:** the start page opens with the stage hero and `Transform` on three sample outputs; the numbers band follows the tour instead of the hero.

### Fixed

- **Code blocks:** a long line scrolled to its end keeps the block's right padding.
- **Section:** in `width="full"` the picture of a `Figure` keeps the wide content column; only its ground runs edge to edge, so the picture no longer grows with the window.

## [0.29.0] - 2026-12-17

### Added

- **Chapter:** opener of a chapter on a long start page, with a large number, a display title, a lead and anchor links to what the chapter covers.
- **Band:** a full-width ground (`sand`, `sunken`, `invert`) around one or more sections.
- **Statement:** one large sentence on its own, a pause between dense sections.
- **Section:** `width="full"` runs the slot edge to edge, for one large picture.
- **Split:** `media="wide"` gives the medium about two thirds of the row.

## [0.28.0] - 2026-12-12

### Added

- **PackageCatalog:** every package of a multi-package project on the start page, grouped by purpose, each with its docs link, registry links, what it does and when to reach for it.

## [0.27.0] - 2026-12-10

### Added

- **Build:** a warning lists the files under `src/` and `docs/` that still contain `TODO(content)`, the marker of starter content to fill or remove.
- **Starter:** a FAQ on the start page, a task guide and an alternatives page under `docs/guides/`, each marked `TODO(content)`.
- **Footer:** `casoon` option links the casoon.de page that matches the project, with its own link text, next to the CASOON logo.
- **SEO:** docs pages are marked up as `TechArticle` of the project, with `BreadcrumbList`, `og:type` `article` and the date of the last commit as `dateModified`.
- **SEO:** `sitemap.xml` carries `<lastmod>` for docs pages and the changelog, from git; a shallow clone gets none. The starter's Pages workflow checks out the full history.
- **SEO:** the `publisher` in the JSON-LD carries the CASOON `logo` and `sameAs` (GitHub, casoon.dev), as on casoon.de.

### Fixed

- **Badge:** `tone="soft"` has an opaque background, so its text keeps 4.5:1 on the sand ground of the `Hero` too.
- **Footer:** the dark-theme CASOON logo has an empty `alt`, so the link to casoon.de reads "CASOON A CASOON project" instead of naming CASOON twice.

## [0.26.0] - 2026-12-09

### Added

- **Showcase:** `output.sourceLang` and `output.sourceLabel` on `ShowcaseExample`, so non-HTML produced artifacts (such as `asciicast v2` JSON, SVG, or YAML) render with the right syntax highlighting and header label in both `ShowcaseExplorer` and detail pages.
- **Showcase detail page (`/showcase/[slug]/`):** renders `group`, `notes`, `output.source`, and `steps` ("How to") below the example panel instead of repeating only the overview card.

## [0.25.0] - 2026-12-09

### Added

- **Hero:** `frame` prop on `layout="split"` (`'glow'`, `'glow-edge'`, `'plain'`, `'none'`; default `'glow'`), so self-framed outputs such as terminals can use a tight 2px glow ring (`glow-edge`) or no outer frame at all (`none`).
- **SEO & AI:** automatic `robots.txt` and `llms.txt` generation at build time (skipped when the project ships its own in `public/`; `llms` option accepts `false` or `{ summary }`), `FAQPage` JSON-LD emitted automatically by `<Faq>`, `hreflang="x-default"`, `og:site_name`, `og:locale` and `og:locale:alternate`, and localized `inLanguage` / `description` in `SoftwareSourceCode` JSON-LD.
- **i18n:** `Header` automatically links `demo` to `/de/demo/` when `lang="de"` and `src/pages/de/demo.astro` exists; `demo` also accepts `{ label, de }` for a German nav label.

### Changed

- **Faq:** progressive-enhancement smooth `<details>` transition (respecting `prefers-reduced-motion: reduce`).

### Fixed

- **Hero:** `.glow` uses `var(--bg-deep)` instead of hardcoded `#f0ebe2` so the card edge adapts cleanly to dark mode, and pauses the glow spin under `prefers-reduced-motion: reduce`.
- **Base:** `<link rel="sitemap">` is emitted whenever `site` is configured, not only when `ogImage` is set.

## [0.24.0] - 2026-12-09

### Changed

- **Code:** syntax highlighting uses an editor-like palette instead of the brand red for everything: keywords purple, types and functions blue, constants amber, strings green, parameters in the accent colour. Each colour reaches at least 5:1 on the code ground in light and dark; code in a `tone="invert"` hero takes the dark values.

### Fixed

- **Compare:** row topics take the same inline Markdown as the cells, so `` `lsp.gdscript.settings` `` is set as code instead of showing its backticks.

## [0.23.2] - 2026-12-04

### Fixed

- **Hero:** a link in the `caption` slot is underlined, so it is distinguishable without colour (axe `link-in-text-block`).

## [0.23.1] - 2026-12-04

### Fixed

- **Per-page language:** every theme component on a page with `<Base lang>` uses that language for its own strings (copy button, install label, default headings, callout titles, tab and file labels, footer catalog link), not only the components given a `lang` prop.

## [0.23.0] - 2026-12-04

### Added

- **Per-page language & switcher:** `Base.astro` accepts optional `lang` (`'en' | 'de'`) and `alternates` (`{ lang, href }[]`) props, emitting `<html lang>`, `<link rel="alternate" hreflang="…">` and a compact language toggle pill in `Header.astro` when alternates are provided. `Header`, `Footer`, `Hero`, `StatBand`, `BuildOutput`, `Quickstart`, `ReleaseHighlights` and `Faq` accept an optional `lang` prop (falling back to `config.lang`), so a project can offer a translated start page (e.g. `/de/`) while keeping docs and showcase in the site's primary language.

## [0.22.2] - 2026-12-03

### Fixed

- **Header:** Below 960 px, the project name shrinks with an ellipsis and the version pill hides below 560 px, so the project name, theme toggle and GitHub button stay on one row on narrow screens instead of wrapping into three rows.
- **BuildOutput:** The "All examples →" link stays on one line (`white-space: nowrap`) when the section heading wraps on mobile.

## [0.22.1] - 2026-12-03

### Fixed

- **Docs:** A link in a table header cell takes the heading colour instead of the accent, which did not reach 4.5:1 on the header cell's darker background with every project accent.

## [0.22.0] - 2026-12-03

### Added

- **Header:** The option `nav` adds further header entries after the theme's own, each a label and an absolute URL, so a project can link a related site from the menu.

## [0.21.0] - 2026-12-02

### Added

- **Components:** `VideoEmbed` shows a YouTube video as a facade: a poster from the project, linked to the video on YouTube. The page makes no request to YouTube and loads no script.

## [0.20.0] - 2026-12-01

### Added

- **Project branding:** The options `favicon` (`svg`, `ico`, `appleTouch`), `logo` (`light`, `dark`, `alt`, `height`) and `ogImage` let a project bring its own favicon, header logo and preview image from its `public/` folder. Each one is optional; without them a site looks as before (CASOON favicon, name as text, generated `og.png`).

## [0.19.0] - 2026-11-25

### Changed

- **Footer:** The author's name links to the author profile on casoon.de; the CASOON logo still links to casoon.de.
- **Structured data:** `author` and `publisher` carry the `@id` that casoon.de gives the person and the company, and `author.url` is the profile page.

## [0.18.0] - 2026-11-23

### Added

- **Tabs:** `bare` drops the panel's frame and background, for tabs that show a terminal scene or a screenshot with a frame of its own.

## [0.17.1] - 2026-11-23

### Fixed

- **Integrations:** The band keeps a section's gap below it, so the section that follows (`Tour`, `BuildOutput`, `Features`) no longer starts flush against its edge.

## [0.17.0] - 2026-11-23

### Added

- **Use cases:** A site with `src/use-cases.ts` (option `useCases`) gets the page `/use-cases/` and a header entry: the first use case as a panel with steps beside a code block, the others as rows with a short data sheet, an optional closing `Tradeoffs`. Type `UseCase` from `@casoon/pages-theme/use-cases`.
- **UseCases:** Use cases on the start page as linked rows of title, sentence, tags and an arrow.
- **Tour:** A presentation of three to five steps beside one stage showing what the selected step produces, without a script.
- **Showcase:** `showcaseLayout: 'explorer'` shows a rail of examples beside one selected example with Output, Source and How-to tabs, without a script. `ShowcaseExample` takes `notes`, `steps` and `output.source` for them. The default stays `list`.
- **StepPath, LinkList:** Building blocks for the docs entry page: a numbered reading path, and linked rows per docs folder (`group`) or as cards (`layout="cards"`).

### Changed

- **Footer:** Compact and light on every site: name, description and package pills in one row, CASOON line, licence, catalog and legal links below; the dark logo in the dark theme. The Project column and the link to the project's catalog entry are gone.
- **Header:** Use cases come first. Below 960 px every header uses two rows, name and tools above, the links under a hairline; below 480 px the links get smaller and scroll sideways, the GitHub button drops its arrow, and below 350 px the version badge goes. The theme toggle is 44 px.
- **Header, Footer:** The showcase is labelled "Examples" (German "Beispiele").
- **Hero (`split`):** Text and output sit side by side down to 760 px at about 38 : 62; a `Terminal` in the output scales padding and font size with the viewport.
- **StatBand:** Four items no longer break 3 + 1: four columns, two by two below 720 px, one below 330 px.
- **Docs:** The table of contents hides below 1180 px; below 860 px the page comes first and the menu follows under a hairline.
- **CodeBlock:** A long file name in the bar breaks instead of pushing the label and copy button out.

### Deprecated

- **Options:** `catalog` has no effect any more, since the footer no longer links a catalog entry.

## [0.16.4] - 2026-11-22

### Changed

- **Hero (`split`):** The eyebrow and `<h1>` now span the full width across both columns so longer titles stay on 1–2 lines instead of stacking tall on the left. Underneath, the description, install box, optional context text, and badges align at the same top edge as the visual output (`castwright`, `chartlet`, or terminal) with consistent vertical spacing.

## [0.16.3] - 2026-11-22

### Fixed

- **Header:** Compact headers (up to two nav links without a website pill) stay on one single row down to 480 px instead of wrapping early at 640 px. Wrapped two-row headers now use `height: auto`, consistent `border-radius: 24px` (including wide headers between 640 and 860 px), and balanced padding so links never crowd or clip.
- **Compare:** Switches to the stacked card layout at 860 px (previously 700 px) to prevent horizontal clipping on narrow desktop and tablet viewports, adds `overflow-wrap: break-word` on cells, and removes the bottom border seam on the highlighted header cell.

## [0.16.2] - 2026-11-21

### Fixed

- **StatBand:** The band now keeps the section spacing below it like every other section, so a heading that follows (`Features`, `Section`) no longer sits directly on its rule.

## [0.16.1] - 2026-11-20

### Fixed

- **OG image, Hero:** A project with `license: false` is no longer called open source: the eyebrow of the OG image and the default eyebrow of `Hero` read "CASOON" instead of "CASOON Open Source".

## [0.16.0] - 2026-11-20

### Added

- **Figure:** `zoom` turns the image into a button that opens it at full size over the page, as a native popover without a script; Esc, the close button or a click outside closes it.

### Changed

- **OG image:** Light instead of dark, after the card of casoon.de: sand ground, name with a short petrol rule beneath, the light logo, the address in petrol. The project's light `accent` replaces the petrol where it is set.

### Fixed

- **OG image:** Built on Linux (the Pages runners), the card used a system font instead of Onest and JetBrains Mono; the renderer now reads TrueType copies of both fonts.

## [0.15.0] - 2026-11-17

### Added

- **Compare:** Two to four columns: `columns` as a list of `{ title, label?, badge? }`, rows as `{ topic, cells }`, `highlight` for the index of the raised column (none when left out). A row with one cell spans all columns; cells take inline Markdown. The two-column form (`columns: [string, string]`, `other`/`own`) stays valid and keeps its last column raised.
- **Compare:** Under 700 px the table is replaced by a list: per topic a heading, beneath it the cells with their column titles, the raised one on a white surface. Nothing scrolls sideways.
- **Hero:** `bleed` for `layout="editorial"`: the output runs out of the bottom edge (no bottom padding, corners or border, a 72 px fade into `--surface`).
- **Hero:** A `caption` slot sets one line under the `output` of the split layout, e.g. a link to the live demo.
- **Figure:** A drawing (inline SVG) in the default slot instead of an image, `title`, and `ground="sand"` for a frame on `--bg-deep`.
- **LinkRow:** Text links with an arrow as a building block; `Section` takes `links` and `Split` uses it for its own.
- **Split:** `align="start"` tops text and medium, for a tall medium.
- **Tokens:** `--max-wide` and `--gutter` for the wide start-page column; `--diagram-node`, `--diagram-line` and `--diagram-accent` for drawings.
- **Footer:** The demo page (`demo`) is listed under Project.

### Changed

- **Defaults:** `Hero`, `Split`, `Spotlight`, `Showcase`, `Tradeoffs` and `Section width="wide"` share the width `--max-wide` (1240 px) and the padding `--gutter` (40 px, 24 px on a phone), so their text edge lines up at 1440 px. `Split` and `Tradeoffs` were 1260 px wide with 24 px padding, `Showcase` and `Spotlight` 1260 px, `Section width="wide"` 1368 px; their text edge moves on every site.
- **Defaults:** The bottom padding of `Hero` is 96 px instead of 140 px (80 px instead of 120 px on a phone), so the next block starts higher on every site.
- **Facts:** `layout="list"` fills its container instead of a 440 px card; the width is up to the place it is set in (the medium of a `Split`, say).
- **BarCompare:** `facts` sit in a grid of 2, 3, 4 or 6 tiles; any other count (5, 7 …) is set as rows, label left and value right, instead of leaving a field empty.
- **Quickstart:** The code column is wider than the text column (5fr/7fr from 860 px); `CodeBlock` shows a thin scrollbar where a line scrolls.
- **Footer:** A Project column of one link is merged with Packages into one column.

## [0.14.0] - 2026-11-17

### Added

- **Components:** `Section` (neutral section frame: heading, lead, slot, `width` of `narrow`, `default` or `wide`), `Figure` (image in a frame with a caption) and `SpecList` (term/value rows over the full width), to replace what project sites rebuilt locally.
- **Layouts:** `layouts/Page.astro`, a plain content page with breadcrumb (`crumbs`), title, lead (`description`) and `width`; the body is set like the docs (`.cp-prose`: headings, lists, tables, code).
- **Badge:** The tones `solid` and `soft` next to `muted`, for result classes such as Automatic / Hint only / Manual; the three differ in weight, not only in colour.
- **CodeBlock:** The `wrap` prop wraps long lines instead of scrolling sideways.
- **Headings:** Every component with a section heading takes `size="section"` (default) or `size="sub"`: `Features`, `BuildOutput`, `ReleaseHighlights`, `Keymap`, `Faq`, `Quickstart`, `Flow`, `Compare`, `AudienceList`, `SectionIntro`, `Spotlight` and `Section`.

### Changed

- **Defaults:** `ReleaseHighlights` shows 3 entries instead of 6 (`max`), and an entry is cut after three lines; the changelog link beside the heading has the rest.
- **Defaults:** Section headings share two sizes, `--h-section` (34–50 px) and `--h-sub` (28–40 px). `Quickstart` was 30 px and `Flow` and `Spotlight` started at 32 px; they now use the section size like the others (`size="sub"` for the smaller one). `Split`, `Showcase` and `Tradeoffs` use `--h-sub`.
- **Defaults:** The space below a section is one token, `--section-y` (64–112 px), instead of 0 to 128 px of padding per component; sections no longer carry top padding. Page rhythm changes on every site, and a site's own block between theme sections needs no extra margin.
- **Features:** The column count follows the item count (4 as 2 + 2, 5 as 3 + 2, 6 as 3 + 3) instead of `auto-fit`; long words and paths wrap inside the card. `body` is inline Markdown now (`code`, **bold**, links), so a backtick in an existing body renders as code.
- **Facts:** In `layout="grid"` the value sits at the top at a fixed position and the label of any length beneath it, so the figures line up across tiles.
- **Keymap:** A long key sequence wraps below the label instead of leaving the card.
- **Faq:** An odd number of questions stays one column instead of leaving an empty field in the frame.
- **Quickstart:** A long command wraps in its code block instead of being cut off.

## [0.13.2] - 2026-11-17

### Fixed

- **Docs sidebar:** A folder's own `index.md` (`docs/<group>/index.md`) is listed in that folder's group instead of the first one, so a site with several groups no longer shows every group overview under the first heading.

## [0.13.1] - 2026-11-16

### Fixed

- **StatBand:** On a phone the figures stack as one column without the left hairline and indent; a hairline above each separates them.

## [0.13.0] - 2026-11-16

### Added

- **Components:** `StatBand`, `SectionIntro`, `Split`, `FlowPanel`, `BarCompare`, `ElementList`, `Showcase`, `Compare`, `AudienceList` and `Tradeoffs` — lighter, alternating content blocks for a start page, as an alternative to the `Features` and `Facts` card grids. Nothing existing changes.
- **CodeBlock:** The optional `marks` prop sets numbered dots at the end of lines, to go with the numbered points of a `Split`. Without it the block renders as before.

## [0.12.14] - 2026-11-13

### Changed

- **Header:** The header pill is as wide as the hero (1240px instead of 1000px) and a little taller; menu entries get a soft background on hover and for the current page, and the GitHub link carries an arrow in its own white circle.
- **Hero:** The CASOON family badge is smaller and quieter: no shadow, a lighter outline, and the part after the hairline in a muted tone.

## [0.12.13] - 2026-11-13

### Changed

- **Hero:** An eyebrow that starts with `CASOON` (the default `CASOON Open Source` among them) is set as a family badge with the logo mark instead of a dot.

### Fixed

- **Hero:** A site's own block right after the hero — an aside, a card, a `Spotlight` — no longer sits flush against the hero's lower edge.

## [0.12.12] - 2026-11-11

### Changed

- **Assets:** The CASOON logo and the favicon are turquoise (`#028baa`) instead of red.

## [0.12.11] - 2026-11-11

### Added

- **Components:** `Flow` shows the path from input to result in 3–5 stages, each naming its
  artifact (a file, a command, an output folder).

## [0.12.10] - 2026-11-11

### Fixed

- **Footer:** links to other sites carry a small arrow icon on the baseline instead of the thin
  `↗` character.

## [0.12.9] - 2026-11-11

### Changed

- **Footer:** the project name leads in large type above its description, the link columns sit
  beside it with small captions and mark links to other sites, and the CASOON logo moves into
  the bottom line next to "A CASOON project".

### Fixed

- **Call to action:** a short title stays on one line on wide screens and a longer one breaks
  into two lines of even length, instead of breaking after about 14 characters.

## [0.12.8] - 2026-11-11

### Changed

- **Contributors:** `pnpm test:accent` builds the starter site with `accent` set and checks the
  colour the page computes in light, dark and with the theme toggle.

### Fixed

- **Colours:** the `accent` option takes effect; before, the theme's own `--accent` overrode the
  project colour in every colour scheme.

## [0.12.7] - 2026-11-03

### Changed

- **Contributors:** the repository holds the starter site and the scripts to set up a project
  site (`scripts/init-site.sh`) and roll a version out to all of them (`scripts/rollout.sh`,
  which finds the project repos on GitHub); the process is in `MAINTAINING.md`.
- **Contributors:** `scripts/check-site.cjs` checks a built site (axe WCAG 2.2 AA in light and
  dark theme, links, scripts, external requests); `rollout.sh` runs it on every site before
  committing.

### Fixed

- **Colours:** brand and accent red in the light theme are a shade darker, so red text and
  badges reach 4.5:1 contrast on the sand bands as well, not only on the page background.

## [0.12.6] - 2026-11-02

### Added

- **Package:** first release on npm: layout, components, docs/showcase/changelog routes and
  self-hosted fonts for the GitHub Pages sites of CASOON open-source projects.
