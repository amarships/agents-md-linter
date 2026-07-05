import { join } from 'path';
import { readJson } from '../utils/fs.js';
import type { PackageJson } from './detect-stack.js';

export interface BuildInfo {
  commands: string[];
  tool: string | null;
}

/**
 * Detect build commands for the repository.
 */
export function detectBuildCommands(root: string, packageManager = 'npm'): BuildInfo {
  const commands: string[] = [];
  let tool: string | null = null;

  const pkg = readJson<PackageJson>(join(root, 'package.json'));
  const scripts = pkg?.scripts ?? {};

  const runPrefix =
    packageManager === 'pnpm' ? 'pnpm' :
    packageManager === 'yarn' ? 'yarn' : 'npm run';

  // Detect build script
  if (scripts.build) {
    const buildScript = scripts.build;
    if (buildScript.includes('next')) tool = 'next';
    else if (buildScript.includes('tsc')) tool = 'tsc';
    else if (buildScript.includes('vite')) tool = 'vite';
    else if (buildScript.includes('webpack')) tool = 'webpack';
    else if (buildScript.includes('esbuild')) tool = 'esbuild';
    else if (buildScript.includes('rollup')) tool = 'rollup';
    else if (buildScript.includes('turbo')) tool = 'turborepo';
    commands.push(`${runPrefix} build`);
  }

  // Detect dev script
  if (scripts.dev) {
    commands.push(`${runPrefix} dev`);
  } else if (scripts.start) {
    commands.push(`${runPrefix} start`);
  }

  // Check allDeps for build tools
  const allDeps: Record<string, string> = {
    ...(pkg?.dependencies ?? {}),
    ...(pkg?.devDependencies ?? {}),
  };

  if (!tool) {
    if ('next' in allDeps) tool = 'next';
    else if ('vite' in allDeps) tool = 'vite';
    else if ('webpack' in allDeps) tool = 'webpack';
    else if ('esbuild' in allDeps) tool = 'esbuild';
    else if ('typescript' in allDeps) tool = 'tsc';
    else if ('turbo' in allDeps) tool = 'turborepo';
  }

  return { commands, tool };
}
