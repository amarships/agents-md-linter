import { join } from 'path';
import { readJson, fileExists } from '../utils/fs.js';
import type { PackageJson } from './detect-stack.js';

export interface TestInfo {
  commands: string[];
  framework: string | null;
}

/**
 * Detect test commands and framework for the repository.
 */
export function detectTestCommands(root: string, packageManager = 'npm'): TestInfo {
  const commands: string[] = [];
  let framework: string | null = null;

  // --- Node.js ---
  const pkg = readJson<PackageJson>(join(root, 'package.json'));
  if (pkg?.scripts?.test) {
    const testScript = pkg.scripts.test;
    // Detect framework from script content
    if (testScript.includes('jest')) framework = 'jest';
    else if (testScript.includes('vitest')) framework = 'vitest';
    else if (testScript.includes('mocha')) framework = 'mocha';
    else if (testScript.includes('playwright')) framework = 'playwright';
    else if (testScript.includes('cypress')) framework = 'cypress';

    const runCmd = packageManager === 'pnpm' ? 'pnpm test' :
                   packageManager === 'yarn' ? 'yarn test' : 'npm test';
    commands.push(runCmd);
  }

  // Check devDependencies for test frameworks not in scripts
  const allDeps: Record<string, string> = {
    ...(pkg?.dependencies ?? {}),
    ...(pkg?.devDependencies ?? {}),
  };
  if (!framework) {
    if ('jest' in allDeps) framework = 'jest';
    else if ('vitest' in allDeps) framework = 'vitest';
    else if ('mocha' in allDeps) framework = 'mocha';
    else if ('@playwright/test' in allDeps) framework = 'playwright';
    else if ('cypress' in allDeps) framework = 'cypress';
  }

  // --- Python ---
  if (fileExists(join(root, 'pytest.ini')) || fileExists(join(root, 'pyproject.toml'))) {
    framework = framework ?? 'pytest';
    commands.push('pytest');
  }
  if (fileExists(join(root, 'setup.cfg'))) {
    const content = readJson<Record<string, unknown>>(join(root, 'setup.cfg'));
    if (content) {
      framework = framework ?? 'pytest';
      if (!commands.includes('pytest')) commands.push('pytest');
    }
  }

  return { commands, framework };
}
