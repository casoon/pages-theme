import { execFileSync } from 'node:child_process';

/**
 * Date of the last commit (ISO 8601) of each file under `paths`, keyed by its path relative to
 * `repoRoot`. Empty in a shallow clone, where every file would get the date of the one commit
 * there is, and where git or the repository is missing.
 */
export function gitLastModified(repoRoot: string, paths: string[]): Record<string, string> {
  const git = (...args: string[]) =>
    execFileSync('git', args, {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  try {
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') return {};
    const log = git('log', '--format=%x00%cI', '--name-only', '--relative', '--', ...paths);
    const dates: Record<string, string> = {};
    let date = '';
    for (const line of log.split('\n')) {
      if (line.startsWith('\0')) date = line.slice(1);
      // Newest commit first: the first date seen for a file is its last change.
      else if (line && !(line in dates)) dates[line] = date;
    }
    return dates;
  } catch {
    return {};
  }
}
