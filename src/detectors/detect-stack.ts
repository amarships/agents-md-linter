import { join } from 'path';
import { fileExists, readJson, anyExists } from '../utils/fs.js';

export type Language = 'typescript' | 'javascript' | 'python' | 'unknown';

export interface PackageJson {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  scripts?: Record<string, string>;
  workspaces?: string[] | { packages: string[] };
  [key: string]: unknown;
}

/**
 * Detect the primary programming language(s) used in the repository.
 */
export function detectLanguage(root: string): Language[] {
  const languages: Language[] = [];

  const hasTsConfig = fileExists(join(root, 'tsconfig.json'));
  const pkg = readJson<PackageJson>(join(root, 'package.json'));
  const hasTsDep =
    pkg?.devDependencies?.typescript !== undefined ||
    pkg?.dependencies?.typescript !== undefined;

  if (hasTsConfig || hasTsDep) {
    languages.push('typescript');
  } else if (fileExists(join(root, 'package.json'))) {
    languages.push('javascript');
  }

  const hasPython =
    fileExists(join(root, 'requirements.txt')) ||
    fileExists(join(root, 'pyproject.toml')) ||
    fileExists(join(root, 'setup.py')) ||
    fileExists(join(root, 'setup.cfg')) ||
    fileExists(join(root, 'Pipfile')) ||
    anyExists(root, ['main.py', 'app.py', 'manage.py']) !== null;

  if (hasPython) languages.push('python');

  return languages.length > 0 ? languages : ['unknown'];
}

/**
 * Detect whether the repository is a monorepo.
 */
export function detectMonorepo(root: string): boolean {
  const pkg = readJson<PackageJson>(join(root, 'package.json'));
  if (pkg?.workspaces) return true;
  if (fileExists(join(root, 'pnpm-workspace.yaml'))) return true;
  if (fileExists(join(root, 'lerna.json'))) return true;
  if (fileExists(join(root, 'nx.json'))) return true;
  if (fileExists(join(root, 'turbo.json'))) return true;
  if (fileExists(join(root, 'rush.json'))) return true;
  return false;
}

/**
 * Detect whether GitHub Actions is configured.
 */
export function detectGithubActions(root: string): boolean {
  return (
    fileExists(join(root, '.github', 'workflows')) ||
    fileExists(join(root, '.github'))
  );
}
