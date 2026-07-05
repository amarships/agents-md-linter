import { hasHeading, extractSection, wordCount } from '../utils/markdown.js';
import type { RepoMetadata } from '../scanner.js';

export type Severity = 'error' | 'warn' | 'info';

export interface AuditRule {
  id: string;
  name: string;
  description: string;
  severity: Severity;
  check: (content: string, meta: RepoMetadata) => AuditViolation | null;
}

export interface AuditViolation {
  ruleId: string;
  severity: Severity;
  message: string;
  suggestion?: string;
}

/**
 * All built-in audit rules.
 */
export const AUDIT_RULES: AuditRule[] = [
  {
    id: 'missing-project-overview',
    name: 'Missing project overview',
    description: 'AGENTS.md should contain a "Project Overview" section.',
    severity: 'error',
    check(content) {
      if (!hasHeading(content, 'project overview') && !hasHeading(content, 'overview')) {
        return {
          ruleId: 'missing-project-overview',
          severity: 'error',
          message: 'No "Project Overview" section found.',
          suggestion: 'Add a ## Project Overview section describing what the project does.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-install-command',
    name: 'Missing install command',
    description: 'AGENTS.md should document how to install dependencies.',
    severity: 'error',
    check(content) {
      const hasInstall =
        /`[^`]*(npm install|yarn install|pnpm install|pip install|poetry install|pipenv install)[^`]*`/.test(content);
      if (!hasInstall) {
        return {
          ruleId: 'missing-install-command',
          severity: 'error',
          message: 'No install command found in AGENTS.md.',
          suggestion: 'Add the install command (e.g., `npm install`) in the Setup Instructions section.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-test-command',
    name: 'Missing test command',
    description: 'AGENTS.md should document how to run tests.',
    severity: 'error',
    check(content, meta) {
      if (meta.test.commands.length === 0) return null; // No tests detected — skip
      const hasTest =
        /`[^`]*(npm test|yarn test|pnpm test|pytest|jest|vitest|mocha)[^`]*`/.test(content);
      if (!hasTest) {
        return {
          ruleId: 'missing-test-command',
          severity: 'error',
          message: 'No test command found in AGENTS.md.',
          suggestion: `Add the test command (e.g., \`${meta.test.commands[0]}\`) in the Testing Instructions section.`,
        };
      }
      return null;
    },
  },

  {
    id: 'missing-lint-command',
    name: 'Missing lint/build command',
    description: 'AGENTS.md should document lint and build commands when detectable.',
    severity: 'warn',
    check(content, meta) {
      if (meta.lint.commands.length === 0 && meta.build.commands.length === 0) return null;
      const hasLintOrBuild =
        /`[^`]*(lint|build|format|type-check|tsc|eslint|prettier|ruff|flake8)[^`]*`/.test(content);
      if (!hasLintOrBuild) {
        return {
          ruleId: 'missing-lint-command',
          severity: 'warn',
          message: 'No lint or build command found in AGENTS.md.',
          suggestion: 'Add lint/build commands so agents know how to verify their changes.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-security-section',
    name: 'Missing security/secrets guidance',
    description: 'AGENTS.md should include a section on secrets and security.',
    severity: 'error',
    check(content) {
      if (!hasHeading(content, 'security') && !hasHeading(content, 'secret')) {
        return {
          ruleId: 'missing-security-section',
          severity: 'error',
          message: 'No security or secrets section found.',
          suggestion: 'Add a ## Security and Secrets section warning agents never to commit secrets.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-files-to-avoid',
    name: 'Missing "files to avoid" section',
    description: 'AGENTS.md should list files and folders agents should not modify.',
    severity: 'warn',
    check(content) {
      if (!hasHeading(content, 'avoid') && !hasHeading(content, 'do not')) {
        return {
          ruleId: 'missing-files-to-avoid',
          severity: 'warn',
          message: 'No "files to avoid" section found.',
          suggestion: 'Add a section listing generated files, lock files, and other paths agents should not touch.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-pr-guidelines',
    name: 'Missing PR/contribution guidelines',
    description: 'AGENTS.md should describe PR and review expectations.',
    severity: 'warn',
    check(content) {
      if (!hasHeading(content, 'pr') && !hasHeading(content, 'pull request') && !hasHeading(content, 'contribut')) {
        return {
          ruleId: 'missing-pr-guidelines',
          severity: 'warn',
          message: 'No PR or contribution guidelines section found.',
          suggestion: 'Add a ## PR Guidelines section describing review expectations.',
        };
      }
      return null;
    },
  },

  {
    id: 'vague-overview',
    name: 'Overly vague project overview',
    description: 'The project overview should be substantive (at least 20 words).',
    severity: 'warn',
    check(content) {
      const section = extractSection(content, 'overview');
      if (!section) return null;
      if (wordCount(section) < 20) {
        return {
          ruleId: 'vague-overview',
          severity: 'warn',
          message: 'Project overview is too brief (fewer than 20 words).',
          suggestion: 'Expand the overview to describe what the project does, who uses it, and why it exists.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-env-vars',
    name: 'No mention of environment variables',
    description: 'AGENTS.md should mention environment variables if the project uses them.',
    severity: 'warn',
    check(content, meta) {
      if (!meta.security.hasEnvFile && !meta.security.hasEnvExample) return null;
      const mentionsEnv = /\.env|environment variable|env var/i.test(content);
      if (!mentionsEnv) {
        return {
          ruleId: 'missing-env-vars',
          severity: 'warn',
          message: 'Environment variable files detected but not mentioned in AGENTS.md.',
          suggestion: 'Add a note about required environment variables and how to configure them.',
        };
      }
      return null;
    },
  },

  {
    id: 'missing-generated-files',
    name: 'No mention of generated files or build artifacts',
    description: 'AGENTS.md should note which files are generated and should not be edited.',
    severity: 'info',
    check(content) {
      const mentionsGenerated =
        /generated|build artifact|dist\/|\.generated\.|auto-generated/i.test(content);
      if (!mentionsGenerated) {
        return {
          ruleId: 'missing-generated-files',
          severity: 'info',
          message: 'No mention of generated files or build artifacts.',
          suggestion: 'List generated directories (e.g., dist/, .next/, __pycache__/) in the "Files to Avoid" section.',
        };
      }
      return null;
    },
  },
];
