import type { RepoMetadata } from '../scanner.js';

/**
 * Render the "Project Overview" section.
 */
export function renderProjectOverview(meta: RepoMetadata): string {
  const stack = [
    ...meta.languages.filter((l) => l !== 'unknown'),
    ...meta.frameworks.filter((f) => f !== 'unknown'),
  ].join(', ');

  const monorepoNote = meta.isMonorepo
    ? '\n\nThis is a **monorepo**. Multiple packages or apps live under a single root.'
    : '';

  return `## Project Overview

> **TODO:** Replace this section with a concise description of what the project does, who it is for, and what problem it solves.

**Detected stack:** ${stack || 'unknown'}${monorepoNote}
`;
}

/**
 * Render the "Repository Structure" section.
 */
export function renderRepoStructure(meta: RepoMetadata): string {
  const monorepoNote = meta.isMonorepo
    ? `
This is a monorepo. Key top-level directories:

\`\`\`
packages/      # Individual packages
apps/          # Application entry points
\`\`\`
`
    : '';

  return `## Repository Structure

> **TODO:** Describe the key directories and files in this repository so agents know where to find things.

\`\`\`
.
├── src/           # Source code
├── tests/         # Test files
├── docs/          # Documentation
└── ...
\`\`\`
${monorepoNote}`;
}

/**
 * Render the "Setup Instructions" section.
 */
export function renderSetupInstructions(meta: RepoMetadata): string {
  const envNote = meta.security.hasEnvExample
    ? `
3. Copy the environment variable template and fill in required values:
   \`\`\`bash
   cp .env.example .env
   # Edit .env — never commit real secrets
   \`\`\``
    : meta.security.hasEnvFile
    ? `
> ⚠️ A \`.env\` file was detected. Make sure it is listed in \`.gitignore\` and never committed to version control.`
    : '';

  return `## Setup Instructions

**Prerequisites:** Node.js ≥ 18 (or the relevant runtime for this project).

1. Clone the repository:
   \`\`\`bash
   git clone <repo-url>
   cd <repo-name>
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   ${meta.installCommand}
   \`\`\`
${envNote}`;
}

/**
 * Render the "Development Commands" section.
 */
export function renderDevelopmentCommands(meta: RepoMetadata): string {
  const buildCmds = meta.build.commands.length > 0
    ? meta.build.commands.map((c) => `- \`${c}\``).join('\n')
    : '- *(No build commands detected — add them here)*';

  const devCmd = meta.build.commands.find((c) => c.includes('dev') || c.includes('start'));
  const devNote = devCmd ? `\n\nStart the development server:\n\`\`\`bash\n${devCmd}\n\`\`\`` : '';

  return `## Development Commands

**Build:**
${buildCmds}
${devNote}`;
}

/**
 * Render the "Testing Instructions" section.
 */
export function renderTestingInstructions(meta: RepoMetadata): string {
  const testCmds = meta.test.commands.length > 0
    ? meta.test.commands.map((c) => `\`\`\`bash\n${c}\n\`\`\``).join('\n\n')
    : '```bash\n# TODO: add test command\n```';

  const frameworkNote = meta.test.framework
    ? `\n\nTest framework: **${meta.test.framework}**`
    : '';

  return `## Testing Instructions
${frameworkNote}

Run all tests:

${testCmds}

> Always run tests before opening a pull request. Do not modify test snapshots without understanding the change.`;
}

/**
 * Render the "Coding Conventions" section.
 */
export function renderCodingConventions(meta: RepoMetadata): string {
  const lintCmds = meta.lint.commands.length > 0
    ? meta.lint.commands.map((c) => `- \`${c}\``).join('\n')
    : '- *(No lint commands detected — add them here)*';

  const tools = meta.lint.tools.length > 0
    ? `\n\n**Lint/format tools:** ${meta.lint.tools.join(', ')}`
    : '';

  return `## Coding Conventions

> **TODO:** Describe naming conventions, code style, and any project-specific patterns agents should follow.
${tools}

**Lint and format commands:**
${lintCmds}

- Follow existing patterns in the codebase before introducing new abstractions.
- Keep functions small and single-purpose.
- Write self-documenting code; add comments only when the *why* is not obvious.`;
}

/**
 * Render the "Security and Secrets" section.
 */
export function renderSecurityAndSecrets(meta: RepoMetadata): string {
  const envNote = meta.security.hasEnvExample
    ? `Environment variables are documented in \`.env.example\`. Copy it to \`.env\` and fill in real values locally.`
    : `> **TODO:** Create a \`.env.example\` file listing all required environment variables (without values).`;

  const gitignoreWarning = !meta.security.hasDotenvInGitignore && meta.security.hasEnvFile
    ? `\n\n> ⚠️ **Warning:** A \`.env\` file was detected but \`.env\` does not appear to be in \`.gitignore\`. Add it immediately.`
    : '';

  return `## Security and Secrets

**Never commit secrets, API keys, tokens, or credentials to this repository.**

${envNote}
${gitignoreWarning}

- Do not log secret values, even in debug output.
- Do not hard-code credentials in source files.
- If you accidentally commit a secret, rotate it immediately and rewrite git history.`;
}

/**
 * Render the "Files and Folders to Avoid" section.
 */
export function renderFilesToAvoid(_meta: RepoMetadata): string {
  return `## Files and Folders to Avoid

The following files and directories should **not** be modified by agents unless explicitly instructed:

- \`dist/\` — compiled output, do not edit directly
- \`node_modules/\` — managed by the package manager
- \`.env\` — local secrets, never read or modify
- \`package-lock.json\` / \`pnpm-lock.yaml\` / \`yarn.lock\` — only update via the package manager
- Any file ending in \`.generated.ts\` or \`.auto.ts\`

> **TODO:** Add any project-specific generated files or sensitive directories here.`;
}

/**
 * Render the "PR Guidelines" section.
 */
export function renderPRGuidelines(_meta: RepoMetadata): string {
  return `## PR Guidelines

- Keep pull requests focused on a single concern.
- Write a clear PR description explaining *what* changed and *why*.
- Reference related issues with \`Closes #<issue>\` or \`Relates to #<issue>\`.
- All CI checks must pass before requesting review.
- Do not force-push to shared branches.
- Squash commits before merging unless a detailed history is valuable.

> **TODO:** Add any project-specific review or approval requirements.`;
}

/**
 * Render the "Common Mistakes" section.
 */
export function renderCommonMistakes(meta: RepoMetadata): string {
  const mistakes: string[] = [
    'Running commands from the wrong directory (always run from the repo root unless instructed otherwise).',
    'Forgetting to install dependencies after pulling new changes.',
    'Committing \`.env\` or other secret files.',
    'Editing generated or compiled files directly instead of the source.',
  ];

  if (meta.isMonorepo) {
    mistakes.push('Installing packages at the root instead of the correct workspace package.');
  }

  if (meta.test.framework === 'jest' || meta.test.framework === 'vitest') {
    mistakes.push('Updating test snapshots without reviewing the diff carefully.');
  }

  return `## Common Mistakes

${mistakes.map((m) => `- ${m}`).join('\n')}

> **TODO:** Add project-specific pitfalls discovered during development.`;
}

/**
 * Render the "Notes for AI Agents" section.
 */
export function renderAgentNotes(meta: RepoMetadata): string {
  const ciNote = meta.hasGithubActions
    ? 'GitHub Actions CI is configured. Check \`.github/workflows/\` to understand what runs on each push.'
    : '';

  return `## Notes for AI Agents

This file is the primary source of truth for understanding this repository. Read it fully before making changes.

- Prefer small, incremental changes over large rewrites.
- Run lint and tests after every non-trivial change.
- If a section in this file contradicts the code, flag the discrepancy rather than silently resolving it.
- Do not modify this \`AGENTS.md\` file unless explicitly asked to update it.
${ciNote ? `\n- ${ciNote}` : ''}

> **TODO:** Add any agent-specific instructions, known quirks, or context that would help an AI coding agent work effectively in this codebase.`;
}
