import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import type { AstroIntegration } from 'astro';
import type { Lang } from './lib/i18n';
import { gitLastModified } from './lib/lastmod';
import { renderOgImage } from './lib/og';
import { projectVersion } from './lib/version';

export interface PackageLink {
  /** Label shown in the footer and as badge, e.g. "crates.io" or "npm". */
  label: string;
  href: string;
}

export interface CasoonPagesOptions {
  /** Project name as shown in the header, e.g. "runemark". */
  name: string;
  /** One sentence; used as default meta description. */
  description: string;
  /** A few words for the start page's `<title>` and the OG image: "<name> – <tagline> | CASOON". */
  tagline?: string;
  /** The project's own landing page, e.g. "https://example.com". Linked in header and footer. */
  website?: string;
  /** @deprecated No longer linked from the footer; kept so existing configs still build. */
  catalog?: string | false;
  /** GitHub repository as "owner/name". Omit for a private repository: no GitHub or edit links. */
  repo?: string;
  /** Current release, shown in the header and on docs pages.
   *  Omitted: read from package.json or Cargo.toml next to site/. `false` shows none. */
  version?: string | false;
  /** SPDX licence identifier, or false for proprietary code (no licence named). Default: "MIT". */
  license?: string | false;
  /** Default branch, used for "Edit this page" links. Default: "main". */
  branch?: string;
  /** Project accent colour for light and dark theme. Default: CASOON turquoise. Both must meet 4.5:1 on the page background. */
  accent?: { light: string; dark: string };
  /**
   * Project favicon, as paths in the project's `public/` (resolved with `base`). Each one is
   * optional; what is not set stays the CASOON favicon (SVG only).
   */
  favicon?: { svg?: string; ico?: string; appleTouch?: string };
  /**
   * Project logo for the header, as paths in `public/`: one image per theme. Set, the header
   * shows the image instead of the project name (`alt` defaults to the name, `height` in px
   * defaults to 28). Not set: the name as text.
   */
  logo?: { light: string; dark: string; alt?: string; height?: number };
  /**
   * Preview image for shared links, a path in `public/` (1200 × 630). Set, the theme writes no
   * `og.png` and `og:image` points to this file. Not set: the theme generates one.
   */
  ogImage?: string;
  /** Registry and API-doc links (crates.io, npm, docs.rs …). */
  packages?: PackageLink[];
  /** Docs sidebar groups: folder name in docs/ → label, in display order. Root-level pages join the first group. */
  docsGroups?: Record<string, string>;
  /** Path to the docs folder relative to the repository root, for edit links. Default: "docs". */
  docsDir?: string;
  /** Path to CHANGELOG.md relative to the site root, or false. Default: "../CHANGELOG.md". */
  changelog?: string | false;
  /** Module exporting `examples: ShowcaseExample[]`, relative to the site root, or false. Default: "./src/showcase.ts". */
  showcase?: string | false;
  /**
   * Overview of the showcase: `'list'` shows every example in turn, `'explorer'` a rail of
   * examples beside one selected example with Output, Source and How-to tabs. Default: "list".
   */
  showcaseLayout?: 'list' | 'explorer';
  /**
   * Module exporting `useCases: UseCase[]`, relative to the site root, or false. Default:
   * "./src/use-cases.ts" when that file exists. Adds the /use-cases/ page and its header entry.
   */
  useCases?: string | false;
  /**
   * The theme's own catalogue of its building blocks at /elements/ (an overview and a page per
   * element with the live component), and its header entry. Default: false. Meant for the
   * theme's own site, not for project pages.
   */
  elements?: boolean;
  /**
   * Live demo: the header label linking to /demo/, or false for none. Default: false.
   * Pass `{ label, de }` to customise the German label when `src/pages/de/demo.astro` exists.
   *
   * The page itself belongs to the project (`src/pages/demo.astro`) and wraps its
   * running instance in the `Demo` component — the theme only adds the entry.
   */
  demo?: string | false | { label: string; de?: string };
  /**
   * Automatic `llms.txt` generation at build time for AI crawlers and coding agents.
   * Default: `true` (skipped if the project provides its own `public/llms.txt`).
   */
  llms?: boolean | { summary?: string };
  /**
   * Further header entries after the theme's own, such as a related site: label and an
   * absolute `https://` URL. Default: none.
   */
  nav?: { label: string; href: string }[];
  /**
   * Module exporting `components: Record<string, AstroComponent>`, relative to the site
   * root, for docs MDX next to the theme's own. `docs/` cannot import anything, so this
   * is how a page reaches something only the site can build — a component rendering the
   * project's own output, say. Same name as a theme component: the project's wins.
   */
  mdxComponents?: string;
  /**
   * The page on casoon.de that matches the project, linked in the footer next to the CASOON
   * logo: `path` such as "/tool-engineering/", `label` its link text. Default: none.
   */
  casoon?: { path: string; label: string };
  /** Language of the theme's own UI strings and of `<html lang>`. Default: "en". */
  lang?: Lang;
  /** Lead paragraph of the showcase overview, instead of the theme's generic one. */
  showcaseLead?: string;
}

export interface ResolvedConfig
  extends Required<
    Omit<
      CasoonPagesOptions,
      | 'accent'
      | 'favicon'
      | 'logo'
      | 'ogImage'
      | 'changelog'
      | 'showcase'
      | 'demo'
      | 'mdxComponents'
      | 'catalog'
      | 'useCases'
      | 'llms'
      | 'casoon'
    >
  > {
  accent: { light: string; dark: string } | null;
  /** Project favicon paths in `public/`; empty strings where the CASOON default stays. */
  favicon: { svg: string; ico: string; appleTouch: string };
  logo: { light: string; dark: string; alt: string; height: number } | null;
  /** Path of the project's preview image in `public/`, or an empty string for the generated one. */
  ogImage: string;
  /** Absolute path to CHANGELOG.md, or null when disabled. */
  changelog: string | null;
  hasShowcase: boolean;
  hasUseCases: boolean;
  elements: boolean;
  /** Header label of the demo page, or an empty string when there is none. */
  demo: string;
  /** Optional German header label of the demo page. */
  demoDe: string;
  /** True when `src/pages/de/demo.astro` exists so German pages stay in `/de/demo/`. */
  hasDeDemo: boolean;
  /** Last commit date (ISO) of docs pages and CHANGELOG.md, keyed by path relative to the repository root. */
  lastmod: Record<string, string>;
  /** Matching page on casoon.de, or null for none. */
  casoon: { path: string; label: string } | null;
  /** casoon.dev catalog slug, or an empty string when there is none. */
  catalog: string;
}

const CONFIG_ID = 'virtual:casoon-pages/config';
const SHOWCASE_ID = 'virtual:casoon-pages/showcase';
const USE_CASES_ID = 'virtual:casoon-pages/use-cases';
const MDX_COMPONENTS_ID = 'virtual:casoon-pages/mdx-components';

export default function casoonPages(options: CasoonPagesOptions): AstroIntegration {
  let resolved: ResolvedConfig;
  /** Absolute URL of the site's base path, or null without `site`. */
  let site: URL | null = null;
  /** The site's root folder (site/ in a project repository). */
  let root = '';
  return {
    name: '@casoon/pages-theme',
    hooks: {
      'astro:config:setup': ({ config, updateConfig, injectRoute }) => {
        site = config.site ? new URL(config.base.replace(/\/?$/, '/'), config.site) : null;
        root = fileURLToPath(config.root);
        const showcasePath =
          options.showcase === false
            ? null
            : resolve(root, options.showcase ?? './src/showcase.ts');
        // Opt-in by file: a site without use cases keeps its header as it was.
        const useCasesPath =
          options.useCases === false
            ? null
            : options.useCases
              ? resolve(root, options.useCases)
              : existsSync(resolve(root, './src/use-cases.ts'))
                ? resolve(root, './src/use-cases.ts')
                : null;

        resolved = {
          name: options.name,
          description: options.description,
          tagline: options.tagline ?? '',
          website: options.website ?? '',
          catalog:
            options.catalog === false ? '' : (options.catalog ?? options.repo?.split('/')[1] ?? ''),
          repo: options.repo ?? '',
          version:
            options.version === false
              ? ''
              : (options.version ?? projectVersion(resolve(root, '..'))),
          license: options.license ?? 'MIT',
          branch: options.branch ?? 'main',
          accent: options.accent ?? null,
          favicon: {
            svg: options.favicon?.svg ?? '',
            ico: options.favicon?.ico ?? '',
            appleTouch: options.favicon?.appleTouch ?? '',
          },
          logo: options.logo
            ? {
                light: options.logo.light,
                dark: options.logo.dark,
                alt: options.logo.alt ?? options.name,
                height: options.logo.height ?? 28,
              }
            : null,
          ogImage: options.ogImage ?? '',
          packages: options.packages ?? [],
          docsGroups: options.docsGroups ?? {},
          docsDir: options.docsDir ?? 'docs',
          changelog:
            options.changelog === false
              ? null
              : resolve(root, options.changelog ?? '../CHANGELOG.md'),
          hasShowcase: showcasePath !== null,
          showcaseLayout: options.showcaseLayout ?? 'list',
          hasUseCases: useCasesPath !== null,
          elements: options.elements ?? false,
          demo:
            options.demo === false || options.demo === undefined
              ? ''
              : typeof options.demo === 'string'
                ? options.demo
                : options.demo.label,
          demoDe:
            typeof options.demo === 'object' && options.demo !== null
              ? (options.demo.de ?? options.demo.label)
              : '',
          hasDeDemo: existsSync(resolve(root, 'src/pages/de/demo.astro')),
          nav: options.nav ?? [],
          casoon: options.casoon ?? null,
          lang: options.lang ?? 'en',
          showcaseLead: options.showcaseLead ?? '',
          lastmod: {},
        };
        const repoRoot = resolve(root, '..');
        resolved.lastmod = gitLastModified(repoRoot, [
          resolved.docsDir,
          ...(resolved.changelog ? [relative(repoRoot, resolved.changelog)] : []),
        ]);

        const route = (pattern: string, file: string) =>
          injectRoute({ pattern, entrypoint: `@casoon/pages-theme/routes/${file}` });
        route('/docs/[...slug]', 'docs/[...slug].astro');
        if (resolved.hasShowcase) {
          route('/showcase', 'showcase/index.astro');
          route('/showcase/[slug]', 'showcase/[slug].astro');
        }
        if (resolved.hasUseCases) route('/use-cases', 'use-cases.astro');
        if (resolved.elements) {
          route('/elements', 'elements/index.astro');
          route('/elements/[name]', 'elements/[name].astro');
        }
        if (resolved.changelog) route('/changelog', 'changelog.astro');
        route('/404', '404.astro');

        const modules: Record<string, string> = {
          [CONFIG_ID]: `export default ${JSON.stringify(resolved)};`,
          [SHOWCASE_ID]: showcasePath
            ? `export { examples } from ${JSON.stringify(showcasePath)};`
            : 'export const examples = [];',
          [USE_CASES_ID]: useCasesPath
            ? `export * from ${JSON.stringify(useCasesPath)};`
            : 'export const useCases = [];',
          [MDX_COMPONENTS_ID]: options.mdxComponents
            ? `export { components } from ${JSON.stringify(resolve(root, options.mdxComponents))};`
            : 'export const components = {};',
        };

        updateConfig({
          integrations: [mdx()],
          markdown: { shikiConfig: { theme: 'css-variables' } },
          vite: {
            plugins: [
              {
                name: 'casoon-pages-virtual',
                resolveId: (id: string) => (id in modules ? `\0${id}` : undefined),
                load: (id: string) =>
                  id.startsWith('\0') && id.slice(1) in modules ? modules[id.slice(1)] : undefined,
              },
            ],
            // docs/, examples/ and CHANGELOG.md live next to site/ in the project repository.
            server: { fs: { allow: [resolve(root, '..')] } },
          },
        });
      },
      // Project pages may import the virtual modules too (`config.version` on a start page),
      // so the declarations go into the project's generated types, not just the theme's.
      'astro:config:done': ({ injectTypes }) => {
        injectTypes({
          filename: 'virtual.d.ts',
          content: readFileSync(new URL('./virtual.d.ts', import.meta.url), 'utf8').replace(
            "'./index'",
            "'@casoon/pages-theme'"
          ),
        });
      },
      // Sitemap and OG image (unless the project brings its own) need absolute URLs, so both depend on `site`.
      'astro:build:done': async ({ dir, pages, logger }) => {
        // Starter content carries TODO(content) where it still has to be filled or removed.
        const placeholders = [resolve(root, 'src'), resolve(root, '..', resolved.docsDir)]
          .filter((folder) => existsSync(folder))
          .flatMap((folder) =>
            readdirSync(folder, { recursive: true, encoding: 'utf8' })
              .filter((file) => /\.(astro|ts|md|mdx)$/.test(file))
              .map((file) => resolve(folder, file))
          )
          .filter((file) => readFileSync(file, 'utf8').includes('TODO(content)'));
        if (placeholders.length > 0) {
          logger.warn(
            `TODO(content) left in ${placeholders.length} file(s); fill or remove:\n` +
              placeholders.map((file) => `  ${relative(root, file)}`).join('\n')
          );
        }
        const base = site;
        if (!base) return;
        // A project that writes its own sitemap keeps it: this one is the fallback, not the
        // authority. It only sees that file when the project's integration is listed first.
        const sitemap = new URL('sitemap.xml', dir);
        if (!existsSync(sitemap)) {
          // Site path of each dated file: docs/<id>/ as the glob loader names it, and changelog/.
          const modified = new Map<string, string>();
          for (const [file, date] of Object.entries(resolved.lastmod)) {
            if (file.startsWith(`${resolved.docsDir}/`)) {
              const id = file
                .slice(resolved.docsDir.length + 1)
                .replace(/\.mdx?$/, '')
                .replace(/(^|\/)index$/, '')
                .toLowerCase();
              modified.set(id ? `docs/${id}/` : 'docs/', date);
            } else {
              modified.set('changelog/', date);
            }
          }
          const urls = pages
            .map((page) => page.pathname)
            .filter((pathname) => pathname !== '404/')
            .map((pathname) => {
              const lastmod = modified.get(pathname);
              return `  <url><loc>${new URL(pathname, base).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
            });
          await writeFile(
            sitemap,
            '<?xml version="1.0" encoding="UTF-8"?>\n' +
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
              `${urls.join('\n')}\n</urlset>\n`
          );
        }
        if (!resolved.ogImage) {
          await writeFile(new URL('og.png', dir), await renderOgImage(resolved, base));
        }
        const robots = new URL('robots.txt', dir);
        if (!existsSync(robots)) {
          await writeFile(
            robots,
            `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', base).href}\n`
          );
        }
        const llms = new URL('llms.txt', dir);
        if (options.llms !== false && !existsSync(llms)) {
          const lines: string[] = [`# ${resolved.name}`, ''];
          const lead = resolved.tagline
            ? `${resolved.tagline}. ${resolved.description}`
            : resolved.description;
          lines.push(`> ${lead}`, '');
          if (typeof options.llms === 'object' && options.llms.summary) {
            lines.push(options.llms.summary.trim(), '');
          }
          if (resolved.packages.length > 0) {
            lines.push('## Packages', '');
            for (const pkg of resolved.packages) {
              lines.push(`- [${pkg.label}](${pkg.href})`);
            }
            lines.push('');
          }
          const pageList = pages
            .map((p) => p.pathname)
            .filter((p) => p !== '404/' && p !== '')
            .sort();
          const docsPages = pageList.filter((p) => p.startsWith('docs/'));
          const otherPages = pageList.filter((p) => !p.startsWith('docs/'));
          if (docsPages.length > 0) {
            lines.push('## Documentation', '');
            for (const p of docsPages) {
              const title = p
                .replace(/^docs\//, '')
                .replace(/\/$/, '')
                .replace(/\//g, ' / ');
              lines.push(`- [${title || 'Overview'}](${new URL(p, base).href})`);
            }
            lines.push('');
          }
          if (otherPages.length > 0) {
            lines.push('## Pages', '');
            for (const p of otherPages) {
              lines.push(`- [${p.replace(/\/$/, '')}](${new URL(p, base).href})`);
            }
            lines.push('');
          }
          const meta: string[] = [];
          if (resolved.repo) meta.push(`- GitHub: https://github.com/${resolved.repo}`);
          if (resolved.website) meta.push(`- Website: ${resolved.website}`);
          if (resolved.version) meta.push(`- Version: ${resolved.version}`);
          if (resolved.license) meta.push(`- License: ${resolved.license}`);
          if (meta.length > 0) {
            lines.push('## Links', '', ...meta, '');
          }
          await writeFile(llms, `${lines.join('\n')}\n`);
        }
      },
    },
  };
}
