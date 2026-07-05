import { describe, it, expect } from '@jest/globals';
import { auditAgentsMd } from '../src/auditor/audit-agents-md.js';
import type { RepoMetadata } from '../src/scanner.js';

const mockMeta: RepoMetadata = {
  root: '/mock',
  languages: ['typescript'],
  frameworks: ['nextjs'],
  packageManager: 'pnpm',
  installCommand: 'pnpm install',
  test: { commands: ['pnpm test'], framework: 'jest' },
  build: { commands: ['pnpm build'], tool: 'next' },
  lint: { commands: ['pnpm lint'], tools: ['eslint'] },
  security: {
    detectedFiles: ['.env.example'],
    hasEnvExample: true,
    hasEnvFile: false,
    hasDotenvInGitignore: true,
    hasSecurityMd: false,
  },
  isMonorepo: false,
  hasGithubActions: true,
};

describe('auditor', () => {
  it('passes a perfect AGENTS.md', () => {
    const perfectMd = `
# AGENTS.md

## Project Overview
This is a comprehensive overview of the mock project, which has enough words to satisfy the vague overview check. It is very detailed and clear.

## Setup Instructions
Run \`pnpm install\` to install dependencies.

## Testing Instructions
Run \`pnpm test\` to execute tests.

## Development Commands
Run \`pnpm build\` and \`pnpm lint\`.

## Security and Secrets
Never commit secrets. Check \`.env.example\`.

## Files and Folders to Avoid
Do not touch \`dist/\`.

## PR Guidelines
Follow standard PR processes.
    `;

    const result = auditAgentsMd(perfectMd, mockMeta);
    expect(result.passed).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('fails when missing required sections', () => {
    const badMd = `# AGENTS.md\n\nJust a blank file basically.`;

    const result = auditAgentsMd(badMd, mockMeta);
    expect(result.passed).toBe(false);

    const errorIds = result.errors.map((e) => e.ruleId);
    expect(errorIds).toContain('missing-project-overview');
    expect(errorIds).toContain('missing-install-command');
    expect(errorIds).toContain('missing-test-command');
    expect(errorIds).toContain('missing-security-section');
  });
});
