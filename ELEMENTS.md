# Elements

The components of `@casoon/pages-theme`, grouped by the job they do on a page. Generated from
`lib/elements.ts` by `node scripts/elements-md.ts`; do not edit by hand.

Pick by need: find the job the page has to do in the table, take the component, read its
`Use` and `Avoid`, then its example. Ratings:

- **Recommended:** Fits almost every project page.
- **Solid:** Good where its job comes up.
- **Use sparingly:** Strong once, tiring when repeated.

All components come from `@casoon/pages-theme/components`. Components marked _in a Section_
have no width of their own: put them in a `Section` (or a `Split`), which keeps the content
width. The others are sections themselves.

## By need

| Component | What it does | Use when | Rating |
| --- | --- | --- | --- |
| `Hero` | The opening: claim, lead, install line, one action and a proof of what the project does. | Once, on every start page. | Recommended |
| `Section` | A neutral frame with eyebrow, heading and lead when nothing else fits. | Wrapping lists, figures and custom blocks. | Recommended |
| `SectionIntro` | The head of a section: heading left, a short placing paragraph right. | Above a block that needs a sentence of context. | Solid |
| `Chapter` | A numbered opener for a chapter of a long page, with anchor links to what it covers. | Pages with three or more distinct parts. | Use sparingly |
| `Band` | A full-width ground behind one or more sections. | Grouping sections that belong together. | Solid |
| `Statement` | One large sentence on its own, a pause between dense sections. | Once on a long page. | Use sparingly |
| `CallToAction` | The closing band: one line and one button. | Last on the start page, above the footer. | Recommended |
| `Features` | Three to five core points, each backed by something checkable. | Right after the hero. | Recommended |
| `Split` | Text beside one medium: code, a figure, a flow. | Explaining one idea with its proof. | Recommended |
| `Spotlight` | A two-column feature section further down the page, in a panel. | The one feature that needs more room. | Solid |
| `Bento` | Cards of unequal weight for the parts of a project, each with one visual. | Projects with several packages or tools. | Solid |
| `UseCases` | Rows of real jobs the project does, each linked. | Every start page with a use-cases page. | Recommended |
| `AudienceList` | An editorial list of who it is for: heading left, rows right. | A quieter alternative to a second `Features`. | Solid |
| `Tradeoffs` | What the project is not for, and what it costs. | Honest scoping before the call to action. | Recommended |
| `Compare` | A comparison table with two to four columns, one raised. | Choosing between real alternatives. | Solid |
| `Tour` | Three to five steps beside one stage that shows what the selected step produces. | Explaining how the project works, step by step. | Recommended |
| `Flow` | The path from input to result in three to five stages. | Tools that sit between two things. | Solid |
| `FlowPanel` | A branch: one start, two to four ways, one shared result, as the medium of a `Split`. | When the same input takes different routes. | Use sparingly |
| `AnchorGrid` | Cards right under the hero that jump to parts of the page. | Projects with several audiences or entry points. | Solid |
| `PackageCatalog` | Every package of a multi-package project, grouped by purpose. | Monorepos with more than three packages. | Solid |
| `Install` | Install commands per package manager as tabs, with copy. | In the hero. | Recommended |
| `CodeBlock` | Highlighted code with a title, copy and line marks. | Usage examples next to their explanation. | Recommended |
| `Terminal` | Real ANSI output in a terminal window, rendered at build time. | CLI projects, in the hero or a `Split`. | Recommended |
| `Transform` | Real output twice: raw in a terminal, as a page in a browser window, with tabs. | The proof under the hero of a tool that turns one thing into another. | Recommended |
| `Tabs` | CSS-only tabs, one named slot per tab. | The same example in several languages. | Solid |
| `Quickstart` | Numbered steps from install to first result, with code beside them. | Start pages of libraries. | Solid |
| `Keymap` | Keyboard shortcuts or CLI flags, grouped into cards. | Tools people drive by keyboard. | Solid |
| `FileSet` | The files a run produced, as tabs, a grid or a rail. | Generators that write several files. | Solid |
| `BuildOutput` | A file the build produced, embedded as it is. | Showing real output that changes with every release. | Solid |
| `Demo` | A stage for the project running live in the browser, with its own script. | Browser libraries a visitor should try. | Solid |
| `Figure` | An image or drawing in a frame, with title and caption; zoom opens it full size. | Diagrams and screenshots that carry information. | Recommended |
| `Showcase` | A dark panel with a large picture or video beside a short text. | Once, for the strongest example. | Solid |
| `VideoEmbed` | A YouTube video behind a local poster; nothing loads until it is played. | A short demo video. | Solid |
| `DotArt` | A picture drawn as dots in the theme’s colours; layers move with the mouse and on scroll. | A symbol for the project where no real output fits. | Use sparingly |
| `StatBand` | Three or four key figures in one row with hairlines. | Figures with a test or a source behind them. | Recommended |
| `Facts` | Verifiable key figures as tiles or as one list. | When the figures need a label each. | Solid |
| `BarCompare` | Measurements as pairs of bars. | Benchmarks you can reproduce. | Solid |
| `Quote` | One real quote with its source, and where the project was mentioned. | Once there is coverage to link to. | Solid |
| `Badge` | A static badge for version, licence or registry; `Badges` sets a row of them. | In the hero, below the actions. | Recommended |
| `ReleaseHighlights` | The changes of one release, from the changelog. | Projects that release often. | Solid |
| `Integrations` | A grid of things the project plugs into, as text marks. | More than eight integrations. | Use sparingly |
| `LinkRow` | Text links with an arrow below a section. | The way on from any section. | Recommended |
| `Button` | A link as a button: `primary` (dark pill), `secondary` (outlined) or `quiet`. | One primary per view. | Recommended |
| `LinkList` | Linked rows of title, sentence and arrow. | Entry pages that list where to go. | Recommended |
| `StepPath` | A numbered reading path of a few linked steps. | "Start here" on the docs entry page. | Solid |
| `Faq` | Questions and answers as disclosures, with FAQ structured data. | Questions people actually ask. | Solid |
| `ApiEntry` | One API item: kind, name, signature, parameters and text. | Reference pages. | Recommended |
| `Callout` | A note, tip, caution or deprecation in the text. | One thing the reader must not miss. | Solid |
| `SpecList` | Term and value rows: the data sheet of a page. | Metadata of a rule, a format or a release. | Solid |
| `ElementList` | A term in mono beside its explanation. | Options or commands a section talks about. | Solid |
| `Swatch` | A colour token with its value. | Documenting a palette. | Use sparingly |

## Page rhythm

The frame of a start page: where it opens, where it pauses.

### Hero

Recommended. The opening: claim, lead, install line, one action and a proof of what the project does.

- **Use:** Once, on every start page.
- **Avoid:** Twice on a page, or with more than one primary button.

No standalone example: it needs real files or a whole page (see the start page of this site).

### Section

Recommended. A neutral frame with eyebrow, heading and lead when nothing else fits.

- **Use:** Wrapping lists, figures and custom blocks.
- **Avoid:** Around a component that brings its own heading.

```astro
---
import { Section } from '@casoon/pages-theme/components';
---

<Section
  eyebrow="Rendering"
  title="One pass, no script"
  lead="Every escape sequence is resolved at build time."
>
  <p>Any content goes here: a list, a figure, a block of your own.</p>
</Section>
```

### SectionIntro

Solid. The head of a section: heading left, a short placing paragraph right.

- **Use:** Above a block that needs a sentence of context.
- **Avoid:** Above components that have their own heading.

```astro
---
import { SectionIntro } from '@casoon/pages-theme/components';
---

<SectionIntro
  eyebrow="Output"
  title="What the reader gets"
  lead="Text and spans, no script, no image."
/>
```

### Chapter

Use sparingly. A numbered opener for a chapter of a long page, with anchor links to what it covers.

- **Use:** Pages with three or more distinct parts.
- **Avoid:** Short pages: it reads as a second hero.

```astro
---
import { Chapter } from '@casoon/pages-theme/components';
---

<Chapter
  number="02"
  title="In the browser"
  lead="How the rendered output behaves on a page."
  items={[
    {
      label: 'Selection',
      href: '#selection'
    },
    {
      label: 'Themes',
      href: '#themes'
    }
  ]}
/>
```

### Band

Solid. A full-width ground behind one or more sections.

- **Use:** Grouping sections that belong together.
- **Avoid:** Every other section: the page turns striped.

```astro
---
import { Band } from '@casoon/pages-theme/components';
---

<Band
  tone="sand"
>
  <p style="max-width: var(--max-wide); margin: 0 auto; padding: 48px var(--gutter)">Sections inside a Band share one ground.</p>
</Band>
```

### Statement

Use sparingly. One large sentence on its own, a pause between dense sections.

- **Use:** Once on a long page.
- **Avoid:** More than once per page.

```astro
---
import { Statement } from '@casoon/pages-theme/components';
---

<Statement
  text="Captured once, **readable everywhere**."
  note="No script runs in the reader’s browser."
/>
```

### CallToAction

Recommended. The closing band: one line and one button.

- **Use:** Last on the start page, above the footer.
- **Avoid:** In the middle of a page.

```astro
---
import { CallToAction } from '@casoon/pages-theme/components';
---

<CallToAction
  title="Render your first report."
  href="#"
  label="Read the quickstart"
/>
```

## Content

What the project does, and for whom.

### Features

Recommended. Three to five core points, each backed by something checkable.

- **Use:** Right after the hero.
- **Avoid:** Lists of more than six: use `layout="grid"`.

```astro
---
import { Features } from '@casoon/pages-theme/components';
---

<Features
  heading="Why it holds"
  items={[
    {
      title: 'Selectable',
      body: 'The output is text on the page, not a picture of it.'
    },
    {
      title: 'Accessible',
      body: 'Every colour pair is checked against 4.5:1.'
    },
    {
      title: 'No script',
      body: 'Rendered at build time, nothing runs in the browser.'
    }
  ]}
/>
```

### Split

Recommended. Text beside one medium: code, a figure, a flow.

- **Use:** Explaining one idea with its proof.
- **Avoid:** Three in a row without a pause.

```astro
---
import { Split } from '@casoon/pages-theme/components';
---

<Split
  index="01"
  title="Render once"
  lead="The renderer resolves every escape sequence into spans."
  points={[
    'Colours as classes',
    'Cursor moves flattened'
  ]}
>
  <pre class="astro-code" style="border:1px solid var(--border);border-radius:14px;background:var(--surface)"><code>runemark render report.ansi &gt; report.html</code></pre>
</Split>
```

### Spotlight

Solid. A two-column feature section further down the page, in a panel.

- **Use:** The one feature that needs more room.
- **Avoid:** Several in a row: use `Split`.

```astro
---
import { Spotlight } from '@casoon/pages-theme/components';
---

<Spotlight
  eyebrow="Themes"
  title="Light and dark from one file"
  lead="The palette is a set of custom properties."
>
  <p style="padding:24px">Medium</p>
</Spotlight>
```

### Bento

Solid · in a Section. Cards of unequal weight for the parts of a project, each with one visual.

- **Use:** Projects with several packages or tools.
- **Avoid:** A single package: it looks inflated.

```astro
---
import { Bento, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Bento
    items={[
      {
        title: 'Renderer',
        icon: 'RS',
        label: 'Core',
        body: 'ANSI in, HTML out.',
        meta: [
          'Rust',
          'no deps'
        ],
        visual: {
          type: 'figure',
          value: '0 kB',
          label: 'client JavaScript'
        }
      },
      {
        title: 'Node binding',
        icon: 'JS',
        body: 'The same renderer for Node.',
        visual: {
          type: 'tags',
          items: [
            'npm',
            'ESM',
            'types'
          ]
        }
      }
    ]}
  />
</Section>
```

### UseCases

Recommended. Rows of real jobs the project does, each linked.

- **Use:** Every start page with a use-cases page.
- **Avoid:** Invented scenarios nobody asked for.

```astro
---
import { UseCases } from '@casoon/pages-theme/components';
---

<UseCases
  title="What it gets used for"
  items={[
    {
      title: 'Publish a CI log as a page',
      body: 'The coloured log stays readable after the run.',
      tags: [
        'CI'
      ],
      href: '#'
    },
    {
      title: 'Show real output in docs',
      body: 'Commit the capture, render it in the build.',
      tags: [
        'Docs'
      ],
      href: '#'
    }
  ]}
/>
```

### AudienceList

Solid. An editorial list of who it is for: heading left, rows right.

- **Use:** A quieter alternative to a second `Features`.
- **Avoid:** More than five rows.

```astro
---
import { AudienceList } from '@casoon/pages-theme/components';
---

<AudienceList
  heading="Who it is for"
  items={[
    {
      title: 'Tool authors',
      body: 'Show the real output of your CLI.'
    },
    {
      title: 'CI maintainers',
      body: 'Keep logs readable after the run.'
    }
  ]}
/>
```

### Tradeoffs

Recommended. What the project is not for, and what it costs.

- **Use:** Honest scoping before the call to action.
- **Avoid:** Listing missing features as a roadmap.

```astro
---
import { Tradeoffs } from '@casoon/pages-theme/components';
---

<Tradeoffs
  title="What it does not do"
  items={[
    'No live terminal in the browser.',
    'No images of output.',
    'No themes beyond light and dark.'
  ]}
/>
```

### Compare

Solid. A comparison table with two to four columns, one raised.

- **Use:** Choosing between real alternatives.
- **Avoid:** Comparisons against straw men.

```astro
---
import { Compare } from '@casoon/pages-theme/components';
---

<Compare
  columns={[
    'Screenshot',
    'runemark'
  ]}
  rows={[
    {
      topic: 'Selectable text',
      other: 'no',
      own: 'yes'
    },
    {
      topic: 'Weight',
      other: '~200 kB',
      own: '~3 kB'
    }
  ]}
/>
```

### Tour

Recommended. Three to five steps beside one stage that shows what the selected step produces.

- **Use:** Explaining how the project works, step by step.
- **Avoid:** Steps without something to show.

```astro
---
import { Tour } from '@casoon/pages-theme/components';
---

<Tour
  title="Captured once, readable everywhere."
  steps={[
    {
      title: 'Record the output',
      body: 'Pipe any command into a file.'
    },
    {
      title: 'Turn it into HTML',
      body: 'One pass resolves every escape sequence.'
    }
  ]}
>
  <Fragment slot="step-1"><p>report.ansi</p></Fragment>
  <Fragment slot="step-2"><p>report.html</p></Fragment>
</Tour>
```

### Flow

Solid. The path from input to result in three to five stages.

- **Use:** Tools that sit between two things.
- **Avoid:** A single step: say it in a sentence.

```astro
---
import { Flow } from '@casoon/pages-theme/components';
---

<Flow
  title="From stream to page"
  stages={[
    {
      label: 'In',
      artifact: 'report.ansi',
      title: 'Capture',
      body: 'The command writes colours.'
    },
    {
      label: 'Render',
      artifact: 'runemark',
      title: 'Convert',
      body: 'Spans and classes.'
    },
    {
      label: 'Out',
      artifact: 'report.html',
      title: 'Publish',
      body: 'A static page.'
    }
  ]}
/>
```

### FlowPanel

Use sparingly · in a Section. A branch: one start, two to four ways, one shared result, as the medium of a `Split`.

- **Use:** When the same input takes different routes.
- **Avoid:** A straight run of steps: use `Flow`.

```astro
---
import { FlowPanel, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <FlowPanel
    start={{
      title: 'report.ansi',
      body: 'Captured output'
    }}
    paths={[
      {
        label: 'CLI',
        title: 'runemark render',
        body: 'In a shell script'
      },
      {
        label: 'Node',
        title: 'render()',
        body: 'In the site build'
      }
    ]}
    result="report.html"
  />
</Section>
```

### AnchorGrid

Solid. Cards right under the hero that jump to parts of the page.

- **Use:** Projects with several audiences or entry points.
- **Avoid:** Pages short enough to scroll.

```astro
---
import { AnchorGrid } from '@casoon/pages-theme/components';
---

<AnchorGrid
  items={[
    {
      label: 'Rust',
      title: 'Use the crate',
      body: 'In a CLI or a build script.',
      href: '#'
    },
    {
      label: 'Node',
      title: 'Use the package',
      body: 'In a site build.',
      href: '#'
    }
  ]}
/>
```

### PackageCatalog

Solid · in a Section. Every package of a multi-package project, grouped by purpose.

- **Use:** Monorepos with more than three packages.
- **Avoid:** One or two packages: use `Bento` or `Features`.

```astro
---
import { PackageCatalog, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <PackageCatalog
    groups={[
      {
        title: 'Core',
        body: 'The renderer itself.',
        packages: [
          {
            name: 'runemark',
            purpose: 'ANSI to HTML.',
            registries: [
              {
                label: 'crates.io',
                href: '#'
              }
            ]
          }
        ]
      }
    ]}
  />
</Section>
```

## Code and output

Showing the thing itself instead of describing it.

### Install

Recommended · in a Section. Install commands per package manager as tabs, with copy.

- **Use:** In the hero.
- **Avoid:** Repeating it further down the page.

```astro
---
import { Install, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Install
    commands={[
      {
        label: 'cargo',
        command: 'cargo add runemark'
      },
      {
        label: 'npm',
        command: 'npm i @casoon/runemark'
      }
    ]}
  />
</Section>
```

### CodeBlock

Recommended · in a Section. Highlighted code with a title, copy and line marks.

- **Use:** Usage examples next to their explanation.
- **Avoid:** Blocks longer than about 25 lines on the start page.

```astro
---
import { CodeBlock, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <CodeBlock
    title="render.mjs"
    lang="js"
    code={'import { render } from \'@casoon/runemark\';\n\nconst html = render(ansi);'}
  />
</Section>
```

### Terminal

Recommended · in a Section. Real ANSI output in a terminal window, rendered at build time.

- **Use:** CLI projects, in the hero or a `Split`.
- **Avoid:** Faked output typed by hand.

```astro
---
import { Section, Terminal } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Terminal
    title="runemark check ./report"
    dots
    ansi={'\u001b[32m✓\u001b[0m  parsed      142 frames        \u001b[2m18ms\u001b[0m\n\u001b[32m✓\u001b[0m  resolved    38 sgr sequences  \u001b[2m3ms\u001b[0m\n\u001b[33m!\u001b[0m  clipped     2 wide glyphs     \u001b[2mU+1F680\u001b[0m\n\u001b[31m✗\u001b[0m  contrast    1 pair below 4.5  \u001b[2mline 91\u001b[0m'}
  />
</Section>
```

### Transform

Recommended · in a Section. Real output twice: raw in a terminal, as a page in a browser window, with tabs.

- **Use:** The proof under the hero of a tool that turns one thing into another.
- **Avoid:** When input and result look the same: show one `Terminal`.

```astro
---
import { Section, Transform } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Transform
    items={[
      {
        label: 'runemark check',
        command: 'runemark check ./report',
        ansi: '\u001b[32m✓\u001b[0m  parsed      142 frames        \u001b[2m18ms\u001b[0m\n\u001b[32m✓\u001b[0m  resolved    38 sgr sequences  \u001b[2m3ms\u001b[0m\n\u001b[33m!\u001b[0m  clipped     2 wide glyphs     \u001b[2mU+1F680\u001b[0m\n\u001b[31m✗\u001b[0m  contrast    1 pair below 4.5  \u001b[2mline 91\u001b[0m',
        url: 'ci.example.org/runs/1842'
      },
      {
        label: 'git diff',
        command: 'git diff --color',
        ansi: '\u001b[1m--- a/src/lib.rs\u001b[0m\n\u001b[1m+++ b/src/lib.rs\u001b[0m\n\u001b[31m-let width = 80;\u001b[0m\n\u001b[32m+let width = term_width();\u001b[0m',
        url: 'docs.example.org/changes'
      }
    ]}
  />
</Section>
```

### Tabs

Solid · in a Section. CSS-only tabs, one named slot per tab.

- **Use:** The same example in several languages.
- **Avoid:** Hiding content the reader needs side by side.

```astro
---
import { Section, Tabs } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Tabs
    tabs={[
      {
        id: 'rust',
        label: 'Rust'
      },
      {
        id: 'node',
        label: 'Node'
      }
    ]}
  >
    <Fragment slot="rust"><p><code>Renderer::new(Options::default())</code></p></Fragment>
    <Fragment slot="node"><p><code>render(ansi)</code></p></Fragment>
  </Tabs>
</Section>
```

### Quickstart

Solid. Numbered steps from install to first result, with code beside them.

- **Use:** Start pages of libraries.
- **Avoid:** More than four steps: link the docs.

```astro
---
import { Quickstart } from '@casoon/pages-theme/components';
---

<Quickstart
  title="Quickstart"
  steps={[
    'Install the crate',
    'Capture a stream',
    'Render it'
  ]}
>
  <pre class="astro-code" style="border:1px solid var(--border);border-radius:14px;background:var(--surface)"><code>cargo add runemark</code></pre>
</Quickstart>
```

### Keymap

Solid. Keyboard shortcuts or CLI flags, grouped into cards.

- **Use:** Tools people drive by keyboard.
- **Avoid:** A full manual: link the reference.

```astro
---
import { Keymap } from '@casoon/pages-theme/components';
---

<Keymap
  groups={[
    {
      heading: 'Navigation',
      items: [
        {
          label: 'Next frame',
          keys: [
            'j'
          ]
        },
        {
          label: 'Search',
          keys: [
            'ctrl',
            'f'
          ]
        }
      ]
    }
  ]}
/>
```

### FileSet

Solid. The files a run produced, as tabs, a grid or a rail.

- **Use:** Generators that write several files.
- **Avoid:** One file: use `CodeBlock`.

No standalone example: it needs real files or a whole page (see the showcase).

### BuildOutput

Solid. A file the build produced, embedded as it is.

- **Use:** Showing real output that changes with every release.
- **Avoid:** Files longer than a screen.

No standalone example: it needs real files or a whole page (see the catalogue).

### Demo

Solid. A stage for the project running live in the browser, with its own script.

- **Use:** Browser libraries a visitor should try.
- **Avoid:** Projects that do not run in a browser.

No standalone example: it needs real files or a whole page (see the demo page).

## Pictures

Images, video and drawings.

### Figure

Recommended · in a Section. An image or drawing in a frame, with title and caption; zoom opens it full size.

- **Use:** Diagrams and screenshots that carry information.
- **Avoid:** Decorative images.

```astro
---
import { Figure, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Figure
    title="Pipeline"
    caption="A drawing passed as the slot."
    ground="sand"
  >
    <svg viewBox="0 0 300 60" role="img" aria-label="Three boxes in a row"><rect x="5" y="15" width="80" height="30" rx="6" fill="none" stroke="currentColor"/><rect x="110" y="15" width="80" height="30" rx="6" fill="none" stroke="currentColor"/><rect x="215" y="15" width="80" height="30" rx="6" fill="none" stroke="currentColor"/></svg>
  </Figure>
</Section>
```

### Showcase

Solid. A dark panel with a large picture or video beside a short text.

- **Use:** Once, for the strongest example.
- **Avoid:** Twice on a page.

```astro
---
import { Showcase } from '@casoon/pages-theme/components';
---

<Showcase
  eyebrow="Examples"
  title="Real output, rendered"
  lead="Every example is built from a capture."
>
  <p style="padding:24px;color:#fafaf9">Medium</p>
</Showcase>
```

### VideoEmbed

Solid. A YouTube video behind a local poster; nothing loads until it is played.

- **Use:** A short demo video.
- **Avoid:** Videos that only repeat the page.

No standalone example: it needs real files or a whole page (see the catalogue).

### DotArt

Use sparingly · in a Section. A picture drawn as dots in the theme’s colours; layers move with the mouse and on scroll.

- **Use:** A symbol for the project where no real output fits.
- **Avoid:** As a stand-in for output that exists: show it.

```astro
---
import { DotArt, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <DotArt
    alt="A window of dots with an arrow pointing right."
    layers={[
      {
        map: '\n##########\n#........#\n#.******.#\n#........#\n##########',
        depth: 0.3
      },
      {
        map: '\n\n\n            * *\n\n',
        depth: 1
      }
    ]}
  />
</Section>
```

## Numbers and proof

Facts a reader can check.

### StatBand

Recommended. Three or four key figures in one row with hairlines.

- **Use:** Figures with a test or a source behind them.
- **Avoid:** Numbers nobody can check, or right under every hero.

```astro
---
import { StatBand } from '@casoon/pages-theme/components';
---

<StatBand
  items={[
    {
      value: '0 kB',
      label: 'client JavaScript'
    },
    {
      value: '142',
      label: 'golden fixtures'
    },
    {
      value: '4.5:1',
      label: 'minimum contrast'
    }
  ]}
/>
```

### Facts

Solid. Verifiable key figures as tiles or as one list.

- **Use:** When the figures need a label each.
- **Avoid:** Next to a `StatBand` with the same numbers.

```astro
---
import { Facts } from '@casoon/pages-theme/components';
---

<Facts
  items={[
    {
      value: '3 kB',
      label: 'CSS'
    },
    {
      value: '2',
      label: 'bindings'
    }
  ]}
/>
```

### BarCompare

Solid · in a Section. Measurements as pairs of bars.

- **Use:** Benchmarks you can reproduce.
- **Avoid:** Comparisons against straw men.

```astro
---
import { BarCompare, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <BarCompare
    title="Render time"
    series={[
      'runemark',
      'screenshot'
    ]}
    rows={[
      {
        label: '1,000 lines',
        values: [
          4,
          180
        ],
        display: [
          '4 ms',
          '180 ms'
        ]
      }
    ]}
  />
</Section>
```

### Quote

Solid · in a Section. One real quote with its source, and where the project was mentioned.

- **Use:** Once there is coverage to link to.
- **Avoid:** Quotes without a link, or written for the page.

```astro
---
import { Quote, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Quote
    text="Finally a CI log I can link to."
    source="Sample quote, A team blog"
    mentions={[
      {
        name: 'Weekly'
      },
      {
        name: 'Digest'
      }
    ]}
  />
</Section>
```

### Badge

Recommended · in a Section. A static badge for version, licence or registry; `Badges` sets a row of them.

- **Use:** In the hero, below the actions.
- **Avoid:** External badge services.

```astro
---
import { Badge, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Badge
    tone="accent"
  >
    crates.io 0.4.2
  </Badge>
</Section>
```

### ReleaseHighlights

Solid. The changes of one release, from the changelog.

- **Use:** Projects that release often.
- **Avoid:** Releases with one entry.

No standalone example: it needs real files or a whole page (see the start page of this site).

### Integrations

Use sparingly · in a Section. A grid of things the project plugs into, as text marks.

- **Use:** More than eight integrations.
- **Avoid:** Few items: the grid has nothing to carry.

```astro
---
import { Integrations, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Integrations
    items={[
      {
        name: 'GitHub Actions',
        category: 'CI',
        icon: 'GH'
      },
      {
        name: 'Astro',
        category: 'Sites',
        icon: 'AS'
      }
    ]}
  />
</Section>
```

## Ways on

Where the reader goes next.

### LinkRow

Recommended · in a Section. Text links with an arrow below a section.

- **Use:** The way on from any section.
- **Avoid:** Next to a primary button: it competes.

```astro
---
import { LinkRow, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <LinkRow
    links={[
      {
        label: 'Read the guide',
        href: '#'
      },
      {
        label: 'See the API',
        href: '#'
      }
    ]}
  />
</Section>
```

### Button

Recommended · in a Section. A link as a button: `primary` (dark pill), `secondary` (outlined) or `quiet`.

- **Use:** One primary per view.
- **Avoid:** Rows of primary buttons.

```astro
---
import { Button, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Button
    href="#"
  >
    Read the quickstart
  </Button>
</Section>
```

### LinkList

Recommended · in a Section. Linked rows of title, sentence and arrow.

- **Use:** Entry pages that list where to go.
- **Avoid:** Two links: use `LinkRow`.

```astro
---
import { LinkList, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <LinkList
    items={[
      {
        title: 'Quickstart',
        body: 'Render a stream to HTML.',
        href: '#'
      },
      {
        title: 'API reference',
        body: 'Renderer, Options and the helpers.',
        href: '#'
      }
    ]}
  />
</Section>
```

### StepPath

Solid · in a Section. A numbered reading path of a few linked steps.

- **Use:** "Start here" on the docs entry page.
- **Avoid:** More than four steps.

```astro
---
import { Section, StepPath } from '@casoon/pages-theme/components';
---

<Section title="…">
  <StepPath
    steps={[
      {
        title: 'Install',
        body: 'Add the crate.',
        href: '#'
      },
      {
        title: 'Render',
        body: 'Turn a stream into HTML.',
        href: '#'
      },
      {
        title: 'Ship',
        body: 'Include the stylesheet.',
        href: '#'
      }
    ]}
  />
</Section>
```

### Faq

Solid. Questions and answers as disclosures, with FAQ structured data.

- **Use:** Questions people actually ask.
- **Avoid:** Marketing answers to questions nobody asked.

```astro
---
import { Faq } from '@casoon/pages-theme/components';
---

<Faq
  items={[
    {
      q: 'Does it need JavaScript in the browser?',
      a: 'No. The HTML is complete when it reaches the page.'
    },
    {
      q: 'Can I theme it?',
      a: 'Yes, through CSS custom properties.'
    }
  ]}
/>
```

## Docs pages

Blocks for reference pages and guides.

### ApiEntry

Recommended · in a Section. One API item: kind, name, signature, parameters and text.

- **Use:** Reference pages.
- **Avoid:** Guides: they explain, they do not list.

```astro
---
import { ApiEntry, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <ApiEntry
    kind="fn"
    name="render"
    signature="render(input: string, options?: Options): string"
    lang="ts"
    params={[
      {
        name: 'input',
        type: 'string',
        desc: 'The raw ANSI stream.'
      }
    ]}
  >
    <p>Renders the stream to an HTML fragment.</p>
  </ApiEntry>
</Section>
```

### Callout

Solid · in a Section. A note, tip, caution or deprecation in the text.

- **Use:** One thing the reader must not miss.
- **Avoid:** Several in a row: they stop standing out.

```astro
---
import { Callout, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Callout
    type="tip"
    title="Force colours"
  >
    <p>Most tools turn colours off when they do not write to a terminal.</p>
  </Callout>
</Section>
```

### SpecList

Solid · in a Section. Term and value rows: the data sheet of a page.

- **Use:** Metadata of a rule, a format or a release.
- **Avoid:** Long explanations: use `ElementList`.

```astro
---
import { Section, SpecList } from '@casoon/pages-theme/components';
---

<Section title="…">
  <SpecList
    items={[
      {
        term: 'Level',
        value: 'AA'
      },
      {
        term: 'Scope',
        value: 'Colour pairs'
      }
    ]}
  />
</Section>
```

### ElementList

Solid · in a Section. A term in mono beside its explanation.

- **Use:** Options or commands a section talks about.
- **Avoid:** Two items: say it in a sentence.

```astro
---
import { ElementList, Section } from '@casoon/pages-theme/components';
---

<Section title="…">
  <ElementList
    items={[
      {
        term: '--wrap',
        body: 'Wraps long lines instead of scrolling.'
      },
      {
        term: '--theme',
        body: '`light`, `dark` or `auto`.'
      }
    ]}
  />
</Section>
```

### Swatch

Use sparingly · in a Section. A colour token with its value.

- **Use:** Documenting a palette.
- **Avoid:** Anywhere but a design reference.

```astro
---
import { Section, Swatch } from '@casoon/pages-theme/components';
---

<Section title="…">
  <Swatch
    token="--accent"
    value="project accent"
  />
</Section>
```
