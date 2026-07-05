/**
 * agents-md-linter — public API
 *
 * Import these functions to integrate agents-md-linter into your own tooling.
 */

export { scanRepository } from './scanner.js';
export type { RepoMetadata } from './scanner.js';

export { generateAgentsMd, mergeAgentsMd } from './generator/generate-agents-md.js';

export { auditAgentsMd, formatAuditResult } from './auditor/audit-agents-md.js';
export type { AuditResult } from './auditor/audit-agents-md.js';

export { AUDIT_RULES } from './auditor/rules.js';
export type { AuditRule, AuditViolation, Severity } from './auditor/rules.js';

export { detectPackageManager, installCommand } from './detectors/detect-package-manager.js';
export { detectLanguage, detectMonorepo, detectGithubActions } from './detectors/detect-stack.js';
export { detectFrameworks } from './detectors/detect-framework.js';
export { detectTestCommands } from './detectors/detect-test-commands.js';
export { detectBuildCommands } from './detectors/detect-build-commands.js';
export { detectLintCommands } from './detectors/detect-lint-commands.js';
export { detectSecurityFiles } from './detectors/detect-security-files.js';
