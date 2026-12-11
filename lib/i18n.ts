/** UI strings the theme emits itself. Project-supplied props and content stay untranslated. */

export type Lang = 'en' | 'de';

const en = {
  dateLocale: 'en-GB',
  skipLink: 'Skip to content',
  mainNav: 'Main',
  docs: 'Docs',
  showcase: 'Examples',
  changelog: 'Changelog',
  darkTheme: 'Dark theme',
  copy: 'Copy',
  copied: 'Copied',
  footerPackages: 'Packages',
  allProjects: 'All projects',
  footerBy: 'A CASOON project',
  imprint: 'Imprint',
  privacyPolicy: 'Privacy Policy',
  license: (id: string) => `${id} License`,
  docsNav: 'Documentation',
  breadcrumb: 'Breadcrumb',
  pagerDocs: 'Previous and next page',
  pagerShowcase: 'Previous and next example',
  previous: 'Previous',
  next: 'Next',
  editPage: 'Edit this page on GitHub',
  docsFor: (version: string) => `Docs for v${version}`,
  onThisPage: 'On this page',
  heroEyebrow: 'CASOON Open Source',
  /** Eyebrow of a project without an open-source license (`license: false`). */
  heroEyebrowClosed: 'CASOON',
  installLabel: 'Package manager',
  callout: { note: 'Note', tip: 'Tip', caution: 'Caution', deprecated: 'Deprecated' },
  buildOutputHeading: 'Generated at build time',
  allExamples: 'All examples',
  featuresHeading: 'What it does',
  overview: 'Overview',
  packageCount: (n: number) => (n === 1 ? '1 package' : `${n} packages`),
  packageUse: 'Use it for',
  quickstartTitle: 'Quickstart',
  quickstartLead:
    'From install to a first result. The full walkthrough lives in the documentation.',
  readDocs: 'Read the documentation',
  parameters: 'Parameters',
  detail: 'Detail',
  input: 'Input',
  output: 'Output',
  keyFacts: 'Key facts',
  themeDependent: 'theme-dependent',
  tabsLabel: 'Variants',
  filesLabel: 'Generated files',
  notFoundTitle: 'Page not found',
  notFoundHeading: 'This page does not exist.',
  notFoundBody: 'The address may be outdated, or the page moved when the docs were restructured.',
  backToStart: 'Back to the start page',
  openDocs: 'Open the documentation',
  changelogDescription: (name: string) => `Release history of ${name}.`,
  changelogLeadBefore: 'Generated from',
  changelogLeadAfter: 'in the project repository. Never maintained twice.',
  showcaseDescription: (name: string) => `Real input and output of ${name}.`,
  showcaseLead: (name: string) =>
    `Each example shows real output produced by ${name} itself, from files in the project repository. Input on the left, output on the right.`,
  faqHeading: 'Frequently asked questions',
  newIn: (version: string) => `New in v${version}`,
  zoomImage: (alt: string) => (alt ? `Enlarge image: ${alt}` : 'Enlarge image'),
  close: 'Close',
  watchOnYoutube: (title: string, duration?: string) =>
    `Watch on YouTube, opens in a new tab: ${title}${duration ? ` (${duration})` : ''}`,
  useCases: 'Use cases',
  useCasesLead: (name: string, count: number) =>
    `${count === 1 ? 'One job' : `${count} jobs`} ${name} gets used for. Each one names what you need and where to start.`,
  source: 'Source',
  howTo: 'How to',
  notes: 'Notes',
  produced: 'Produced markup',
  exampleView: 'View',
  openExample: 'Open as a page',
};

export type Strings = typeof en;

const de: Strings = {
  dateLocale: 'de-DE',
  skipLink: 'Zum Inhalt springen',
  mainNav: 'Hauptnavigation',
  docs: 'Doku',
  showcase: 'Beispiele',
  changelog: 'Änderungen',
  darkTheme: 'Dunkles Design',
  copy: 'Kopieren',
  copied: 'Kopiert',
  footerPackages: 'Pakete',
  allProjects: 'Alle Projekte',
  footerBy: 'Ein Projekt von CASOON',
  imprint: 'Impressum',
  privacyPolicy: 'Datenschutz',
  license: (id) => `${id}-Lizenz`,
  docsNav: 'Dokumentation',
  breadcrumb: 'Navigationspfad',
  pagerDocs: 'Vorherige und nächste Seite',
  pagerShowcase: 'Vorheriges und nächstes Beispiel',
  previous: 'Zurück',
  next: 'Weiter',
  editPage: 'Diese Seite auf GitHub bearbeiten',
  docsFor: (version) => `Doku für v${version}`,
  onThisPage: 'Auf dieser Seite',
  heroEyebrow: 'CASOON Open Source',
  heroEyebrowClosed: 'CASOON',
  installLabel: 'Paketmanager',
  callout: { note: 'Hinweis', tip: 'Tipp', caution: 'Achtung', deprecated: 'Veraltet' },
  buildOutputHeading: 'Beim Build erzeugt',
  allExamples: 'Alle Beispiele',
  featuresHeading: 'Was es kann',
  overview: 'Überblick',
  packageCount: (n: number) => (n === 1 ? '1 Paket' : `${n} Pakete`),
  packageUse: 'Einsatz',
  quickstartTitle: 'Schnellstart',
  quickstartLead:
    'Von der Installation zum ersten Ergebnis. Die ausführliche Anleitung steht in der Dokumentation.',
  readDocs: 'Zur Dokumentation',
  parameters: 'Parameter',
  detail: 'Details',
  input: 'Eingabe',
  output: 'Ausgabe',
  keyFacts: 'Eckdaten',
  themeDependent: 'je nach Farbschema',
  tabsLabel: 'Varianten',
  filesLabel: 'Erzeugte Dateien',
  notFoundTitle: 'Seite nicht gefunden',
  notFoundHeading: 'Diese Seite gibt es nicht.',
  notFoundBody:
    'Die Adresse ist vielleicht veraltet, oder die Seite ist beim Umbau der Doku umgezogen.',
  backToStart: 'Zur Startseite',
  openDocs: 'Zur Dokumentation',
  changelogDescription: (name) => `Versionsgeschichte von ${name}.`,
  changelogLeadBefore: 'Erzeugt aus',
  changelogLeadAfter: 'im Projekt-Repository. Wird nie doppelt gepflegt.',
  showcaseDescription: (name) => `Echte Ein- und Ausgaben von ${name}.`,
  showcaseLead: (name) =>
    `Jedes Beispiel zeigt echte Ausgabe, die ${name} selbst erzeugt hat, aus Dateien im Projekt-Repository. Links die Eingabe, rechts die Ausgabe.`,
  faqHeading: 'Häufige Fragen',
  newIn: (version) => `Neu in v${version}`,
  zoomImage: (alt) => (alt ? `Bild vergrößern: ${alt}` : 'Bild vergrößern'),
  close: 'Schließen',
  watchOnYoutube: (title, duration) =>
    `Auf YouTube ansehen, öffnet in neuem Tab: ${title}${duration ? ` (${duration})` : ''}`,
  useCases: 'Einsatzfälle',
  useCasesLead: (name, count) =>
    `${count === 1 ? 'Eine Aufgabe' : `${count} Aufgaben`}, für die ${name} eingesetzt wird. Zu jeder steht, was man braucht und wo man anfängt.`,
  source: 'Quelltext',
  howTo: 'Anleitung',
  notes: 'Anmerkungen',
  produced: 'Erzeugtes Markup',
  exampleView: 'Ansicht',
  openExample: 'Als eigene Seite öffnen',
};

export const strings: Record<Lang, Strings> = { en, de };

export const t = (lang: Lang): Strings => strings[lang];

/** Key in `Astro.locals` under which `Base.astro` keeps the language of the page it renders. */
const PAGE_LANG = 'casoonPagesLang';

/** Called by `Base.astro`: every theme component inside the page then uses `lang`. */
export const setPageLang = (locals: object, lang: Lang): void => {
  (locals as Record<string, unknown>)[PAGE_LANG] = lang;
};

/**
 * Language of the page being rendered: the `lang` given to `Base.astro`, else `fallback` (the
 * site's `lang`). Lets a translated start page get the theme's own strings (copy button, install
 * label, headings) in its language without a `lang` prop on each component.
 */
export const pageLang = (locals: object, fallback: Lang): Lang =>
  ((locals as Record<string, unknown>)[PAGE_LANG] as Lang | undefined) ?? fallback;

/** "CASOON Open Source" only for a project with an open-source license; `license: false` is not. */
export const eyebrow = (lang: Lang, license: string | false): string =>
  license ? strings[lang].heroEyebrow : strings[lang].heroEyebrowClosed;
