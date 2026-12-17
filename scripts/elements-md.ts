/**
 * Writes ELEMENTS.md from lib/elements.ts: the theme's components by the job they do, rated, with
 * use, avoid and an example. Shipped with the package, so an agent building a project page reads
 * the catalogue that matches the installed version. `--check` fails when the file is stale.
 *
 *   node scripts/elements-md.ts [--check]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { elements, exampleCode, groups, ratings } from '../lib/elements.ts';

const out = new URL('../ELEMENTS.md', import.meta.url);
const cell = (text: string) => text.replace(/\|/g, '\\|');
const order = Object.keys(ratings) as (keyof typeof ratings)[];

const lines = [
  '# Elements',
  '',
  'The components of `@casoon/pages-theme`, grouped by the job they do on a page. Generated from',
  '`lib/elements.ts` by `node scripts/elements-md.ts`; do not edit by hand.',
  '',
  'Pick by need: find the job the page has to do in the table, take the component, read its',
  '`Use` and `Avoid`, then its example. Ratings:',
  '',
  ...order.map((r) => `- **${ratings[r].label}:** ${ratings[r].note}`),
  '',
  'All components come from `@casoon/pages-theme/components`. Components marked _in a Section_',
  'have no width of their own: put them in a `Section` (or a `Split`), which keeps the content',
  'width. The others are sections themselves.',
  '',
  '## By need',
  '',
  '| Component | What it does | Use when | Rating |',
  '| --- | --- | --- | --- |',
  ...elements.map(
    (e) => `| \`${e.name}\` | ${cell(e.does)} | ${cell(e.use)} | ${ratings[e.rating].label} |`
  ),
  '',
];

for (const group of groups) {
  lines.push(`## ${group.title}`, '', group.lead, '');
  for (const e of elements.filter((x) => x.group === group.id)) {
    lines.push(`### ${e.name}`, '');
    lines.push(`${ratings[e.rating].label}${e.inSection ? ' · in a Section' : ''}. ${e.does}`, '');
    lines.push(`- **Use:** ${e.use}`, `- **Avoid:** ${e.avoid}`, '');
    const code = exampleCode(e);
    if (code) lines.push('```astro', code, '```', '');
    else if (e.see)
      lines.push(
        `No standalone example: it needs real files or a whole page (see ${e.see.label.toLowerCase()}).`,
        ''
      );
  }
}

const text = `${lines.join('\n').trimEnd()}\n`;
if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(out, 'utf8');
  } catch {}
  if (current !== text) {
    console.error('ELEMENTS.md is stale: run node scripts/elements-md.ts');
    process.exit(1);
  }
  console.log('ELEMENTS.md is current');
} else {
  writeFileSync(out, text);
  console.log(`wrote ELEMENTS.md (${elements.length} elements)`);
}
