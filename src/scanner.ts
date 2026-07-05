import { resolve } from 'path';
import { isDirectory } from './utils/fs.js';
import { detectLanguage, detectMonorepo, detectGithubActions } from './detectors/detect-stack.js';
import { detectPackageManager, installCommand } from './detectors/detect-package-manager.js';
import { detectFrameworks } from './detectors/detect-framework.js';
import { detectTestCommands } from './detectors/detect-test-commands.js';
import { detectBuildCommands } from './detectors/detect-build-commands.js';
import { detectLintCommands } from './detectors/detect-lint-commands.js';
import { detectSecurityFiles } from './detectors/detect-security-files.js';
import type { Language, Framework } from './detectors/detect-stack.js';
import type { PackageManager } from './detectors/detect-package-manager.js';

export interface RepoMetadata {
  /** Absolute path to the scanned repository root. */
  root: string;
  /** Detected programming languages. */
  languages: Language[];
  /** Detected frameworks. */
  frameworks: Framework[];
  /** Detected package manager. */
  packageManager: PackageManager;
  /** Install command derived from package manager. */
  installCommand: string;
  /** Test commands and framework. */
  test: {
    commands: string[];
    framework: string | null;
  };
  /** Build commands and tool. */
  build: {
    commands: string[];
    tool: string | null;
  };
  /** Lint commands and tools. */
  lint: {
    commands: string[];
    tools: string[];
  };
  /** Security-related file presence info. */
  security: {
    detectedFiles: string[];
    hasEnvExample: boolean;
    hasEnvFile: boolean;
    hasDotenvInGitignore: boolean;
    hasSecurityMd: boolean;
  };
  /** Whether the repo appears to be a monorepo. */
  isMonorepo: boolean;
  /** Whether GitHub Actions workflows are present. */
  hasGithubActions: boolean;
}

/**
 * Scan a repository directory and return aggregated metadata.
 *
 * @param targetPath - Path to the repository root (defaults to current working directory).
 */
export function scanRepository(targetPath?: string): RepoMetadata {
  const root = resolve(targetPath ?? process.cwd());

  if (!isDirectory(root)) {
    throw new Error(`Target path is not a directory: ${root}`);
  }

  const packageManager = detectPackageManager(root);
  const languages = detectLanguage(root);
  const frameworks = detectFrameworks(root);
  const test = detectTestCommands(root, packageManager);
  const build = detectBuildCommands(root, packageManager);
  const lint = detectLintCommands(root, packageManager);
  const security = detectSecurityFiles(root);
  const isMonorepo = detectMonorepo(root);
  const hasGithubActions = detectGithubActions(root);

  return {
    root,
    languages,
    frameworks,
    packageManager,
    installCommand: installCommand(packageManager),
    test,
    build,
    lint,
    security,
    isMonorepo,
    hasGithubActions,
  };
}
