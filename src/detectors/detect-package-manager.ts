import { join } from 'path';
import { fileExists } from '../utils/fs.js';

export type PackageManager = 'pnpm' | 'yarn' | 'npm' | 'poetry' | 'pip' | 'pipenv' | 'unknown';

/**
 * Detect the package manager used in the repository.
 * Checks for lock files and config files in order of specificity.
 */
export function detectPackageManager(root: string): PackageManager {
  if (fileExists(join(root, 'pnpm-lock.yaml'))) return 'pnpm';
  if (fileExists(join(root, 'yarn.lock'))) return 'yarn';
  if (fileExists(join(root, 'package-lock.json'))) return 'npm';
  if (fileExists(join(root, 'poetry.lock')) || fileExists(join(root, 'pyproject.toml'))) {
    return 'poetry';
  }
  if (fileExists(join(root, 'Pipfile'))) return 'pipenv';
  if (fileExists(join(root, 'requirements.txt'))) return 'pip';
  if (fileExists(join(root, 'package.json'))) return 'npm';
  return 'unknown';
}

/**
 * Return the install command for the detected package manager.
 */
export function installCommand(pm: PackageManager): string {
  switch (pm) {
    case 'pnpm':
      return 'pnpm install';
    case 'yarn':
      return 'yarn install';
    case 'npm':
      return 'npm install';
    case 'poetry':
      return 'poetry install';
    case 'pipenv':
      return 'pipenv install';
    case 'pip':
      return 'pip install -r requirements.txt';
    default:
      return 'See project documentation for installation instructions.';
  }
}
