/**
 * The building blocks of the theme for the elements pages (`elements: true`): group, rating,
 * what each does, when to use it and when not, and one example. The example is rendered live
 * with the real component and printed as the code that produces it, so both stay the same.
 * `slot` / `slots` are plain HTML for the default and named slots. An element without an
 * example (it needs files, a release or a whole page) links to where it lives instead.
 */

export type Rating = 'recommended' | 'solid' | 'sparingly';

export interface Example {
  props?: Record<string, unknown>;
  slot?: string;
  slots?: Record<string, string>;
}

export interface Element {
  name: string;
  group: string;
  rating: Rating;
  does: string;
  use: string;
  avoid: string;
  example?: Example;
  /**
   * The component has no width of its own and sits inside a `Section` (or a `Split`) on a page;
   * its example is shown and printed that way.
   */
  inSection?: boolean;
  /** Where to see it when there is no example. */
  see?: { label: string; href: string };
}

export const groups = [
  {
    id: 'rhythm',
    title: 'Page rhythm',
    lead: 'The frame of a start page: where it opens, where it pauses.',
  },
  { id: 'content', title: 'Content', lead: 'What the project does, and for whom.' },
  {
    id: 'output',
    title: 'Code and output',
    lead: 'Showing the thing itself instead of describing it.',
  },
  { id: 'pictures', title: 'Pictures', lead: 'Images, video and drawings.' },
  { id: 'proof', title: 'Numbers and proof', lead: 'Facts a reader can check.' },
  { id: 'nav', title: 'Ways on', lead: 'Where the reader goes next.' },
  { id: 'docs', title: 'Docs pages', lead: 'Blocks for reference pages and guides.' },
] as const;

export const ratings: Record<Rating, { label: string; level: number; note: string }> = {
  recommended: { label: 'Recommended', level: 3, note: 'Fits almost every project page.' },
  solid: { label: 'Solid', level: 2, note: 'Good where its job comes up.' },
  sparingly: { label: 'Use sparingly', level: 1, note: 'Strong once, tiring when repeated.' },
};

const ESC = '\u001b';
const ansi = [
  `${ESC}[32m✓${ESC}[0m  parsed      142 frames        ${ESC}[2m18ms${ESC}[0m`,
  `${ESC}[32m✓${ESC}[0m  resolved    38 sgr sequences  ${ESC}[2m3ms${ESC}[0m`,
  `${ESC}[33m!${ESC}[0m  clipped     2 wide glyphs     ${ESC}[2mU+1F680${ESC}[0m`,
  `${ESC}[31m✗${ESC}[0m  contrast    1 pair below 4.5  ${ESC}[2mline 91${ESC}[0m`,
].join('\n');
const diff = [
  `${ESC}[1m--- a/src/lib.rs${ESC}[0m`,
  `${ESC}[1m+++ b/src/lib.rs${ESC}[0m`,
  `${ESC}[31m-let width = 80;${ESC}[0m`,
  `${ESC}[32m+let width = term_width();${ESC}[0m`,
].join('\n');

export const elements: Element[] = [
  // Page rhythm
  {
    name: 'Hero',
    group: 'rhythm',
    rating: 'recommended',
    does: 'The opening: claim, lead, install line, one action and a proof of what the project does.',
    use: 'Once, on every start page.',
    avoid: 'Twice on a page, or with more than one primary button.',
    see: { label: 'The start page of this site', href: '' },
  },
  {
    name: 'Section',
    group: 'rhythm',
    rating: 'recommended',
    does: 'A neutral frame with eyebrow, heading and lead when nothing else fits.',
    use: 'Wrapping lists, figures and custom blocks.',
    avoid: 'Around a component that brings its own heading.',
    example: {
      props: {
        eyebrow: 'Rendering',
        title: 'One pass, no script',
        lead: 'Every escape sequence is resolved at build time.',
      },
      slot: '<p>Any content goes here: a list, a figure, a block of your own.</p>',
    },
  },
  {
    name: 'SectionIntro',
    group: 'rhythm',
    rating: 'solid',
    does: 'The head of a section: heading left, a short placing paragraph right.',
    use: 'Above a block that needs a sentence of context.',
    avoid: 'Above components that have their own heading.',
    example: {
      props: {
        eyebrow: 'Output',
        title: 'What the reader gets',
        lead: 'Text and spans, no script, no image.',
      },
    },
  },
  {
    name: 'Chapter',
    group: 'rhythm',
    rating: 'sparingly',
    does: 'A numbered opener for a chapter of a long page, with anchor links to what it covers.',
    use: 'Pages with three or more distinct parts.',
    avoid: 'Short pages: it reads as a second hero.',
    example: {
      props: {
        number: '02',
        title: 'In the browser',
        lead: 'How the rendered output behaves on a page.',
        items: [
          { label: 'Selection', href: '#selection' },
          { label: 'Themes', href: '#themes' },
        ],
      },
    },
  },
  {
    name: 'Band',
    group: 'rhythm',
    rating: 'solid',
    does: 'A full-width ground behind one or more sections.',
    use: 'Grouping sections that belong together.',
    avoid: 'Every other section: the page turns striped.',
    example: {
      props: { tone: 'sand' },
      slot: '<p style="max-width: var(--max-wide); margin: 0 auto; padding: 48px var(--gutter)">Sections inside a Band share one ground.</p>',
    },
  },
  {
    name: 'Statement',
    group: 'rhythm',
    rating: 'sparingly',
    does: 'One large sentence on its own, a pause between dense sections.',
    use: 'Once on a long page.',
    avoid: 'More than once per page.',
    example: {
      props: {
        text: 'Captured once, **readable everywhere**.',
        note: 'No script runs in the reader’s browser.',
      },
    },
  },
  {
    name: 'CallToAction',
    group: 'rhythm',
    rating: 'recommended',
    does: 'The closing band: one line and one button.',
    use: 'Last on the start page, above the footer.',
    avoid: 'In the middle of a page.',
    example: {
      props: { title: 'Render your first report.', href: '#', label: 'Read the quickstart' },
    },
  },
  // Content
  {
    name: 'Features',
    group: 'content',
    rating: 'recommended',
    does: 'Three to five core points, each backed by something checkable.',
    use: 'Right after the hero.',
    avoid: 'Lists of more than six: use `layout="grid"`.',
    example: {
      props: {
        heading: 'Why it holds',
        items: [
          { title: 'Selectable', body: 'The output is text on the page, not a picture of it.' },
          { title: 'Accessible', body: 'Every colour pair is checked against 4.5:1.' },
          { title: 'No script', body: 'Rendered at build time, nothing runs in the browser.' },
        ],
      },
    },
  },
  {
    name: 'Split',
    group: 'content',
    rating: 'recommended',
    does: 'Text beside one medium: code, a figure, a flow.',
    use: 'Explaining one idea with its proof.',
    avoid: 'Three in a row without a pause.',
    example: {
      props: {
        index: '01',
        title: 'Render once',
        lead: 'The renderer resolves every escape sequence into spans.',
        points: ['Colours as classes', 'Cursor moves flattened'],
      },
      slot: '<pre class="astro-code" style="border:1px solid var(--border);border-radius:14px;background:var(--surface)"><code>runemark render report.ansi &gt; report.html</code></pre>',
    },
  },
  {
    name: 'Spotlight',
    group: 'content',
    rating: 'solid',
    does: 'A two-column feature section further down the page, in a panel.',
    use: 'The one feature that needs more room.',
    avoid: 'Several in a row: use `Split`.',
    example: {
      props: {
        eyebrow: 'Themes',
        title: 'Light and dark from one file',
        lead: 'The palette is a set of custom properties.',
      },
      slot: '<p style="padding:24px">Medium</p>',
    },
  },
  {
    name: 'Bento',
    inSection: true,
    group: 'content',
    rating: 'solid',
    does: 'Cards of unequal weight for the parts of a project, each with one visual.',
    use: 'Projects with several packages or tools.',
    avoid: 'A single package: it looks inflated.',
    example: {
      props: {
        items: [
          {
            title: 'Renderer',
            icon: 'RS',
            label: 'Core',
            body: 'ANSI in, HTML out.',
            meta: ['Rust', 'no deps'],
            visual: { type: 'figure', value: '0 kB', label: 'client JavaScript' },
          },
          {
            title: 'Node binding',
            icon: 'JS',
            body: 'The same renderer for Node.',
            visual: { type: 'tags', items: ['npm', 'ESM', 'types'] },
          },
        ],
      },
    },
  },
  {
    name: 'UseCases',
    group: 'content',
    rating: 'recommended',
    does: 'Rows of real jobs the project does, each linked.',
    use: 'Every start page with a use-cases page.',
    avoid: 'Invented scenarios nobody asked for.',
    example: {
      props: {
        title: 'What it gets used for',
        items: [
          {
            title: 'Publish a CI log as a page',
            body: 'The coloured log stays readable after the run.',
            tags: ['CI'],
            href: '#',
          },
          {
            title: 'Show real output in docs',
            body: 'Commit the capture, render it in the build.',
            tags: ['Docs'],
            href: '#',
          },
        ],
      },
    },
  },
  {
    name: 'AudienceList',
    group: 'content',
    rating: 'solid',
    does: 'An editorial list of who it is for: heading left, rows right.',
    use: 'A quieter alternative to a second `Features`.',
    avoid: 'More than five rows.',
    example: {
      props: {
        heading: 'Who it is for',
        items: [
          { title: 'Tool authors', body: 'Show the real output of your CLI.' },
          { title: 'CI maintainers', body: 'Keep logs readable after the run.' },
        ],
      },
    },
  },
  {
    name: 'Tradeoffs',
    group: 'content',
    rating: 'recommended',
    does: 'What the project is not for, and what it costs.',
    use: 'Honest scoping before the call to action.',
    avoid: 'Listing missing features as a roadmap.',
    example: {
      props: {
        title: 'What it does not do',
        items: [
          'No live terminal in the browser.',
          'No images of output.',
          'No themes beyond light and dark.',
        ],
      },
    },
  },
  {
    name: 'Compare',
    group: 'content',
    rating: 'solid',
    does: 'A comparison table with two to four columns, one raised.',
    use: 'Choosing between real alternatives.',
    avoid: 'Comparisons against straw men.',
    example: {
      props: {
        columns: ['Screenshot', 'runemark'],
        rows: [
          { topic: 'Selectable text', other: 'no', own: 'yes' },
          { topic: 'Weight', other: '~200 kB', own: '~3 kB' },
        ],
      },
    },
  },
  {
    name: 'Tour',
    group: 'content',
    rating: 'recommended',
    does: 'Three to five steps beside one stage that shows what the selected step produces.',
    use: 'Explaining how the project works, step by step.',
    avoid: 'Steps without something to show.',
    example: {
      props: {
        title: 'Captured once, readable everywhere.',
        steps: [
          { title: 'Record the output', body: 'Pipe any command into a file.' },
          { title: 'Turn it into HTML', body: 'One pass resolves every escape sequence.' },
        ],
      },
      slots: { 'step-1': '<p>report.ansi</p>', 'step-2': '<p>report.html</p>' },
    },
  },
  {
    name: 'Flow',
    group: 'content',
    rating: 'solid',
    does: 'The path from input to result in three to five stages.',
    use: 'Tools that sit between two things.',
    avoid: 'A single step: say it in a sentence.',
    example: {
      props: {
        title: 'From stream to page',
        stages: [
          {
            label: 'In',
            artifact: 'report.ansi',
            title: 'Capture',
            body: 'The command writes colours.',
          },
          { label: 'Render', artifact: 'runemark', title: 'Convert', body: 'Spans and classes.' },
          { label: 'Out', artifact: 'report.html', title: 'Publish', body: 'A static page.' },
        ],
      },
    },
  },
  {
    name: 'FlowPanel',
    inSection: true,
    group: 'content',
    rating: 'sparingly',
    does: 'A branch: one start, two to four ways, one shared result, as the medium of a `Split`.',
    use: 'When the same input takes different routes.',
    avoid: 'A straight run of steps: use `Flow`.',
    example: {
      props: {
        start: { title: 'report.ansi', body: 'Captured output' },
        paths: [
          { label: 'CLI', title: 'runemark render', body: 'In a shell script' },
          { label: 'Node', title: 'render()', body: 'In the site build' },
        ],
        result: 'report.html',
      },
    },
  },
  {
    name: 'AnchorGrid',
    group: 'content',
    rating: 'solid',
    does: 'Cards right under the hero that jump to parts of the page.',
    use: 'Projects with several audiences or entry points.',
    avoid: 'Pages short enough to scroll.',
    example: {
      props: {
        items: [
          { label: 'Rust', title: 'Use the crate', body: 'In a CLI or a build script.', href: '#' },
          { label: 'Node', title: 'Use the package', body: 'In a site build.', href: '#' },
        ],
      },
    },
  },
  {
    name: 'PackageCatalog',
    inSection: true,
    group: 'content',
    rating: 'solid',
    does: 'Every package of a multi-package project, grouped by purpose.',
    use: 'Monorepos with more than three packages.',
    avoid: 'One or two packages: use `Bento` or `Features`.',
    example: {
      props: {
        groups: [
          {
            title: 'Core',
            body: 'The renderer itself.',
            packages: [
              {
                name: 'runemark',
                purpose: 'ANSI to HTML.',
                registries: [{ label: 'crates.io', href: '#' }],
              },
            ],
          },
        ],
      },
    },
  },
  // Code and output
  {
    name: 'Install',
    inSection: true,
    group: 'output',
    rating: 'recommended',
    does: 'Install commands per package manager as tabs, with copy.',
    use: 'In the hero.',
    avoid: 'Repeating it further down the page.',
    example: {
      props: {
        commands: [
          { label: 'cargo', command: 'cargo add runemark' },
          { label: 'npm', command: 'npm i @casoon/runemark' },
        ],
      },
    },
  },
  {
    name: 'CodeBlock',
    inSection: true,
    group: 'output',
    rating: 'recommended',
    does: 'Highlighted code with a title, copy and line marks.',
    use: 'Usage examples next to their explanation.',
    avoid: 'Blocks longer than about 25 lines on the start page.',
    example: {
      props: {
        title: 'render.mjs',
        lang: 'js',
        code: "import { render } from '@casoon/runemark';\n\nconst html = render(ansi);",
      },
    },
  },
  {
    name: 'Terminal',
    inSection: true,
    group: 'output',
    rating: 'recommended',
    does: 'Real ANSI output in a terminal window, rendered at build time.',
    use: 'CLI projects, in the hero or a `Split`.',
    avoid: 'Faked output typed by hand.',
    example: { props: { title: 'runemark check ./report', dots: true, ansi } },
  },
  {
    name: 'Transform',
    inSection: true,
    group: 'output',
    rating: 'recommended',
    does: 'Real output twice: raw in a terminal, as a page in a browser window, with tabs.',
    use: 'The proof under the hero of a tool that turns one thing into another.',
    avoid: 'When input and result look the same: show one `Terminal`.',
    example: {
      props: {
        items: [
          {
            label: 'runemark check',
            command: 'runemark check ./report',
            ansi,
            url: 'ci.example.org/runs/1842',
          },
          {
            label: 'git diff',
            command: 'git diff --color',
            ansi: diff,
            url: 'docs.example.org/changes',
          },
        ],
      },
    },
  },
  {
    name: 'Tabs',
    inSection: true,
    group: 'output',
    rating: 'solid',
    does: 'CSS-only tabs, one named slot per tab.',
    use: 'The same example in several languages.',
    avoid: 'Hiding content the reader needs side by side.',
    example: {
      props: {
        tabs: [
          { id: 'rust', label: 'Rust' },
          { id: 'node', label: 'Node' },
        ],
      },
      slots: {
        rust: '<p><code>Renderer::new(Options::default())</code></p>',
        node: '<p><code>render(ansi)</code></p>',
      },
    },
  },
  {
    name: 'Quickstart',
    group: 'output',
    rating: 'solid',
    does: 'Numbered steps from install to first result, with code beside them.',
    use: 'Start pages of libraries.',
    avoid: 'More than four steps: link the docs.',
    example: {
      props: { title: 'Quickstart', steps: ['Install the crate', 'Capture a stream', 'Render it'] },
      slot: '<pre class="astro-code" style="border:1px solid var(--border);border-radius:14px;background:var(--surface)"><code>cargo add runemark</code></pre>',
    },
  },
  {
    name: 'Keymap',
    group: 'output',
    rating: 'solid',
    does: 'Keyboard shortcuts or CLI flags, grouped into cards.',
    use: 'Tools people drive by keyboard.',
    avoid: 'A full manual: link the reference.',
    example: {
      props: {
        groups: [
          {
            heading: 'Navigation',
            items: [
              { label: 'Next frame', keys: ['j'] },
              { label: 'Search', keys: ['ctrl', 'f'] },
            ],
          },
        ],
      },
    },
  },
  {
    name: 'FileSet',
    group: 'output',
    rating: 'solid',
    does: 'The files a run produced, as tabs, a grid or a rail.',
    use: 'Generators that write several files.',
    avoid: 'One file: use `CodeBlock`.',
    see: { label: 'The showcase', href: 'showcase/' },
  },
  {
    name: 'BuildOutput',
    group: 'output',
    rating: 'solid',
    does: 'A file the build produced, embedded as it is.',
    use: 'Showing real output that changes with every release.',
    avoid: 'Files longer than a screen.',
    see: { label: 'The catalogue', href: 'catalogue/#build-output' },
  },
  {
    name: 'Demo',
    group: 'output',
    rating: 'solid',
    does: 'A stage for the project running live in the browser, with its own script.',
    use: 'Browser libraries a visitor should try.',
    avoid: 'Projects that do not run in a browser.',
    see: { label: 'The demo page', href: 'catalogue/' },
  },
  // Pictures
  {
    name: 'Figure',
    inSection: true,
    group: 'pictures',
    rating: 'recommended',
    does: 'An image or drawing in a frame, with title and caption; zoom opens it full size.',
    use: 'Diagrams and screenshots that carry information.',
    avoid: 'Decorative images.',
    example: {
      props: { title: 'Pipeline', caption: 'A drawing passed as the slot.', ground: 'sand' },
      slot: '<svg viewBox="0 0 300 60" role="img" aria-label="Three boxes in a row"><rect x="5" y="15" width="80" height="30" rx="6" fill="none" stroke="currentColor"/><rect x="110" y="15" width="80" height="30" rx="6" fill="none" stroke="currentColor"/><rect x="215" y="15" width="80" height="30" rx="6" fill="none" stroke="currentColor"/></svg>',
    },
  },
  {
    name: 'Showcase',
    group: 'pictures',
    rating: 'solid',
    does: 'A dark panel with a large picture or video beside a short text.',
    use: 'Once, for the strongest example.',
    avoid: 'Twice on a page.',
    example: {
      props: {
        eyebrow: 'Examples',
        title: 'Real output, rendered',
        lead: 'Every example is built from a capture.',
      },
      slot: '<p style="padding:24px;color:#fafaf9">Medium</p>',
    },
  },
  {
    name: 'VideoEmbed',
    group: 'pictures',
    rating: 'solid',
    does: 'A YouTube video behind a local poster; nothing loads until it is played.',
    use: 'A short demo video.',
    avoid: 'Videos that only repeat the page.',
    see: { label: 'The catalogue', href: 'catalogue/' },
  },
  {
    name: 'DotArt',
    inSection: true,
    group: 'pictures',
    rating: 'sparingly',
    does: 'A picture drawn as dots in the theme’s colours; layers move with the mouse and on scroll.',
    use: 'A symbol for the project where no real output fits.',
    avoid: 'As a stand-in for output that exists: show it.',
    example: {
      props: {
        alt: 'A window of dots with an arrow pointing right.',
        layers: [
          { map: '\n##########\n#........#\n#.******.#\n#........#\n##########', depth: 0.3 },
          { map: '\n\n\n            * *\n\n', depth: 1 },
        ],
      },
    },
  },
  // Numbers and proof
  {
    name: 'StatBand',
    group: 'proof',
    rating: 'recommended',
    does: 'Three or four key figures in one row with hairlines.',
    use: 'Figures with a test or a source behind them.',
    avoid: 'Numbers nobody can check, or right under every hero.',
    example: {
      props: {
        items: [
          { value: '0 kB', label: 'client JavaScript' },
          { value: '142', label: 'golden fixtures' },
          { value: '4.5:1', label: 'minimum contrast' },
        ],
      },
    },
  },
  {
    name: 'Facts',
    group: 'proof',
    rating: 'solid',
    does: 'Verifiable key figures as tiles or as one list.',
    use: 'When the figures need a label each.',
    avoid: 'Next to a `StatBand` with the same numbers.',
    example: {
      props: {
        items: [
          { value: '3 kB', label: 'CSS' },
          { value: '2', label: 'bindings' },
        ],
      },
    },
  },
  {
    name: 'BarCompare',
    inSection: true,
    group: 'proof',
    rating: 'solid',
    does: 'Measurements as pairs of bars.',
    use: 'Benchmarks you can reproduce.',
    avoid: 'Comparisons against straw men.',
    example: {
      props: {
        title: 'Render time',
        series: ['runemark', 'screenshot'],
        rows: [{ label: '1,000 lines', values: [4, 180], display: ['4 ms', '180 ms'] }],
      },
    },
  },
  {
    name: 'Quote',
    inSection: true,
    group: 'proof',
    rating: 'solid',
    does: 'One real quote with its source, and where the project was mentioned.',
    use: 'Once there is coverage to link to.',
    avoid: 'Quotes without a link, or written for the page.',
    example: {
      props: {
        text: 'Finally a CI log I can link to.',
        source: 'Sample quote, A team blog',
        mentions: [{ name: 'Weekly' }, { name: 'Digest' }],
      },
    },
  },
  {
    name: 'Badge',
    inSection: true,
    group: 'proof',
    rating: 'recommended',
    does: 'A static badge for version, licence or registry; `Badges` sets a row of them.',
    use: 'In the hero, below the actions.',
    avoid: 'External badge services.',
    example: { props: { tone: 'accent' }, slot: 'crates.io 0.4.2' },
  },
  {
    name: 'ReleaseHighlights',
    group: 'proof',
    rating: 'solid',
    does: 'The changes of one release, from the changelog.',
    use: 'Projects that release often.',
    avoid: 'Releases with one entry.',
    see: { label: 'The start page of this site', href: '' },
  },
  {
    name: 'Integrations',
    inSection: true,
    group: 'proof',
    rating: 'sparingly',
    does: 'A grid of things the project plugs into, as text marks.',
    use: 'More than eight integrations.',
    avoid: 'Few items: the grid has nothing to carry.',
    example: {
      props: {
        items: [
          { name: 'GitHub Actions', category: 'CI', icon: 'GH' },
          { name: 'Astro', category: 'Sites', icon: 'AS' },
        ],
      },
    },
  },
  // Ways on
  {
    name: 'LinkRow',
    inSection: true,
    group: 'nav',
    rating: 'recommended',
    does: 'Text links with an arrow below a section.',
    use: 'The way on from any section.',
    avoid: 'Next to a primary button: it competes.',
    example: {
      props: {
        links: [
          { label: 'Read the guide', href: '#' },
          { label: 'See the API', href: '#' },
        ],
      },
    },
  },
  {
    name: 'Button',
    inSection: true,
    group: 'nav',
    rating: 'recommended',
    does: 'A link as a button: `primary` (dark pill), `secondary` (outlined) or `quiet`.',
    use: 'One primary per view.',
    avoid: 'Rows of primary buttons.',
    example: { props: { href: '#' }, slot: 'Read the quickstart' },
  },
  {
    name: 'LinkList',
    inSection: true,
    group: 'nav',
    rating: 'recommended',
    does: 'Linked rows of title, sentence and arrow.',
    use: 'Entry pages that list where to go.',
    avoid: 'Two links: use `LinkRow`.',
    example: {
      props: {
        items: [
          { title: 'Quickstart', body: 'Render a stream to HTML.', href: '#' },
          { title: 'API reference', body: 'Renderer, Options and the helpers.', href: '#' },
        ],
      },
    },
  },
  {
    name: 'StepPath',
    inSection: true,
    group: 'nav',
    rating: 'solid',
    does: 'A numbered reading path of a few linked steps.',
    use: '"Start here" on the docs entry page.',
    avoid: 'More than four steps.',
    example: {
      props: {
        steps: [
          { title: 'Install', body: 'Add the crate.', href: '#' },
          { title: 'Render', body: 'Turn a stream into HTML.', href: '#' },
          { title: 'Ship', body: 'Include the stylesheet.', href: '#' },
        ],
      },
    },
  },
  {
    name: 'Faq',
    group: 'nav',
    rating: 'solid',
    does: 'Questions and answers as disclosures, with FAQ structured data.',
    use: 'Questions people actually ask.',
    avoid: 'Marketing answers to questions nobody asked.',
    example: {
      props: {
        items: [
          {
            q: 'Does it need JavaScript in the browser?',
            a: 'No. The HTML is complete when it reaches the page.',
          },
          { q: 'Can I theme it?', a: 'Yes, through CSS custom properties.' },
        ],
      },
    },
  },
  // Docs pages
  {
    name: 'ApiEntry',
    inSection: true,
    group: 'docs',
    rating: 'recommended',
    does: 'One API item: kind, name, signature, parameters and text.',
    use: 'Reference pages.',
    avoid: 'Guides: they explain, they do not list.',
    example: {
      props: {
        kind: 'fn',
        name: 'render',
        signature: 'render(input: string, options?: Options): string',
        lang: 'ts',
        params: [{ name: 'input', type: 'string', desc: 'The raw ANSI stream.' }],
      },
      slot: '<p>Renders the stream to an HTML fragment.</p>',
    },
  },
  {
    name: 'Callout',
    inSection: true,
    group: 'docs',
    rating: 'solid',
    does: 'A note, tip, caution or deprecation in the text.',
    use: 'One thing the reader must not miss.',
    avoid: 'Several in a row: they stop standing out.',
    example: {
      props: { type: 'tip', title: 'Force colours' },
      slot: '<p>Most tools turn colours off when they do not write to a terminal.</p>',
    },
  },
  {
    name: 'SpecList',
    inSection: true,
    group: 'docs',
    rating: 'solid',
    does: 'Term and value rows: the data sheet of a page.',
    use: 'Metadata of a rule, a format or a release.',
    avoid: 'Long explanations: use `ElementList`.',
    example: {
      props: {
        items: [
          { term: 'Level', value: 'AA' },
          { term: 'Scope', value: 'Colour pairs' },
        ],
      },
    },
  },
  {
    name: 'ElementList',
    inSection: true,
    group: 'docs',
    rating: 'solid',
    does: 'A term in mono beside its explanation.',
    use: 'Options or commands a section talks about.',
    avoid: 'Two items: say it in a sentence.',
    example: {
      props: {
        items: [
          { term: '--wrap', body: 'Wraps long lines instead of scrolling.' },
          { term: '--theme', body: '`light`, `dark` or `auto`.' },
        ],
      },
    },
  },
  {
    name: 'Swatch',
    inSection: true,
    group: 'docs',
    rating: 'sparingly',
    does: 'A colour token with its value.',
    use: 'Documenting a palette.',
    avoid: 'Anywhere but a design reference.',
    example: { props: { token: '--accent', value: 'project accent' } },
  },
];

/** URL segment of an element page. */
export const slug = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

const value = (v: unknown, indent: string): string => {
  const json = JSON.stringify(v, null, 2);
  return json
    .replace(/"([A-Za-z_$][\w$]*)":/g, '$1:')
    .replace(
      /"((?:[^"\\]|\\.)*)"/g,
      (_, inner: string) => `'${inner.replace(/\\"/g, '"').replace(/'/g, "\\'")}'`
    )
    .split('\n')
    .join(`\n${indent}`);
};

/** The Astro markup that produces an element's example. */
export function exampleCode(element: Element): string {
  const { name, example } = element;
  if (!example) return '';
  const attrs = Object.entries(example.props ?? {}).map(([key, v]) => {
    if (v === true) return key;
    if (typeof v === 'string' && !/["\n]/.test(v) && !v.includes(ESC)) return `${key}="${v}"`;
    return `${key}={${value(v, '  ')}}`;
  });
  const inner = [
    ...(example.slot ? [example.slot] : []),
    ...Object.entries(example.slots ?? {}).map(
      ([slot, html]) => `<Fragment slot="${slot}">${html}</Fragment>`
    ),
  ];
  const open = attrs.length ? `<${name}\n  ${attrs.join('\n  ')}\n` : `<${name}`;
  let body = inner.length
    ? `${open}>\n  ${inner.join('\n  ')}\n</${name}>`
    : `${open}${attrs.length ? '' : ' '}/>`;
  let imports = name;
  if (element.inSection) {
    body = `<Section title="…">\n  ${body.split('\n').join('\n  ')}\n</Section>`;
    imports = [name, 'Section'].sort().join(', ');
  }
  return `---\nimport { ${imports} } from '@casoon/pages-theme/components';\n---\n\n${body}`;
}
