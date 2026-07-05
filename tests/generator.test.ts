import { describe, it, expect } from '@jest/globals';
import { generateAgentsMd, mergeAgentsMd } from '../src/generator/generate-agents-md.js';
import type { RepoMetadata } from '../src/scanner.js';

const mockMeta: RepoMetadata = {
  root: '/mock',
  languages: ['typescript'],
  frameworks: ['nextjs'],
  packageManager: 'npm',
  installCommand: 'npm install',
  test: { commands: ['npm test'], framework: 'jest' },
  build: { commands: ['npm run build'], tool: 'next' },
  lint: { commands: ['npm run lint'], tools: ['eslint'] },
  security: {
    detectedFiles: [],
    hasEnvExample: false,
    hasEnvFile: false,
    hasDotenvInGitignore: false,
    hasSecurityMd: false,
  },
  isMonorepo: false,
  hasGithubActions: false,
};

describe('generator', () => {
  it('generates a full document with all required sections', () => {
    const md = generateAgentsMd(mockMeta);

    expect(md).toContain('## Project Overview');
    expect(md).toContain('## Setup Instructions');
    expect(md).toContain('npm install');
    expect(md).toContain('## Testing Instructions');
    expect(md).toContain('npm test');
    expect(md).toContain('## Security and Secrets');
  });

  it('merges new sections without overwriting existing ones', () => {
    const existing = `# AGENTS.md

## Project Overview
Custom overview.

## Setup Instructions
Custom setup.
`;

    const generated = generateAgentsMd(mockMeta);
    const merged = mergeAgentsMd(existing, generated);

    // Existing sections should be preserved
    expect(merged).toContain('Custom overview.');
    expect(merged).toContain('Custom setup.');

    // Missing sections should be appended
    expect(merged).toContain('## Testing Instructions');
    expect(merged).toContain('## Security and Secrets');
  });
});
