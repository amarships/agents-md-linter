import { join } from 'path';
import { readJson, readFile } from '../utils/fs.js';
import type { PackageJson } from './detect-stack.js';

export type Framework =
  | 'nextjs'
  | 'react'
  | 'vue'
  | 'svelte'
  | 'express'
  | 'fastapi'
  | 'django'
  | 'flask'
  | 'unknown';

/**
 * Detect the primary web/application framework used in the repository.
 * Returns all detected frameworks (a repo may use multiple).
 */
export function detectFrameworks(root: string): Framework[] {
  const frameworks: Framework[] = [];

  // --- Node.js / JavaScript frameworks ---
  const pkg = readJson<PackageJson>(join(root, 'package.json'));
  const allDeps: Record<string, string> = {
    ...(pkg?.dependencies ?? {}),
    ...(pkg?.devDependencies ?? {}),
  };

  if ('next' in allDeps) frameworks.push('nextjs');
  else if ('react' in allDeps || 'react-dom' in allDeps) frameworks.push('react');

  if ('vue' in allDeps) frameworks.push('vue');
  if ('svelte' in allDeps) frameworks.push('svelte');
  if ('express' in allDeps) frameworks.push('express');

  // --- Python frameworks ---
  const requirementFiles = [
    join(root, 'requirements.txt'),
    join(root, 'requirements-dev.txt'),
    join(root, 'requirements', 'base.txt'),
  ];

  let requirementContent = '';
  for (const f of requirementFiles) {
    const content = readFile(f);
    if (content) requirementContent += content.toLowerCase();
  }

  // Also check pyproject.toml
  const pyproject = readFile(join(root, 'pyproject.toml'))?.toLowerCase() ?? '';
  const allPythonDeps = requirementContent + pyproject;

  if (allPythonDeps.includes('fastapi')) frameworks.push('fastapi');
  if (allPythonDeps.includes('django')) frameworks.push('django');
  if (allPythonDeps.includes('flask')) frameworks.push('flask');

  return frameworks.length > 0 ? frameworks : ['unknown'];
}
