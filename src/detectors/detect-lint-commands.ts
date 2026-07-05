import { join } from 'path';
import { readJson, fileExists } from '../utils/fs.js';
import type { PackageJson } from './detect-stack.js';

export interface LintInfo {
  commands: string[];
  tools: string[];
}

/**
 * Detect lint and format commands for the repository.
 */
export function detectLintCommands(root: string, packageManager = 'npm'): LintInfo {
  const commands: string[] = [];
  const tools: string[] = [];

  const pkg = readJson<PackageJson>(join(root, 'package.json'));
  const scripts = pkg?.scripts ?? {};

  const runPrefix =
    packageManager === 'pnpm' ? 'pnpm' :
    packageManager === 'yarn' ? 'yarn' : 'npm run';

  if (scripts.lint) {
    commands.push(`${runPrefix} lint`);
  }
  if (scripts.format) {
    commands.push(`${runPrefix} format`);
  }
  if (scripts['type-check'] || scripts.typecheck) {
    commands.push(`${runPrefix} type-check`);
  }

  // Detect tools from devDependencies
  const allDeps: Record<string, string> = {
    ...(pkg?.dependencies ?? {}),
    ...(pkg?.devDependencies ?? {}),
  };

  if ('eslint' in allDeps) tools.push('eslint');
  if ('prettier' in allDeps) tools.push('prettier');
  if ('biome' in allDeps) tools.push('biome');
  if ('oxlint' in allDeps) tools.push('oxlint');

  // Python linters
  if (
    fileExists(join(root, '.flake8')) ||
    fileExists(join(root, 'setup.cfg'))
  ) {
    tools.push('flake8');
    if (!commands.includes('flake8 .')) commands.push('flake8 .');
  }
  if (fileExists(join(root, 'pyproject.toml'))) {
    const content = readJson<Record<string, unknown>>(join(root, 'pyproject.toml'));
    if (content) {
      // Check for ruff or black in pyproject.toml
      const raw = JSON.stringify(content).toLowerCase();
      if (raw.includes('ruff')) { tools.push('ruff'); commands.push('ruff check .'); }
      if (raw.includes('black')) { tools.push('black'); commands.push('black --check .'); }
      if (raw.includes('mypy')) { tools.push('mypy'); commands.push('mypy .'); }
    }
  }

  return { commands, tools };
}
