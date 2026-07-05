import { AUDIT_RULES } from './rules.js';
import type { AuditViolation } from './rules.js';
import type { RepoMetadata } from '../scanner.js';

export interface AuditResult {
  passed: boolean;
  violations: AuditViolation[];
  errors: AuditViolation[];
  warnings: AuditViolation[];
  infos: AuditViolation[];
  totalChecks: number;
  passedChecks: number;
}

/**
 * Run all audit rules against the provided AGENTS.md content.
 *
 * @param content - Raw string content of the AGENTS.md file.
 * @param meta    - Repository metadata from the scanner.
 */
export function auditAgentsMd(content: string, meta: RepoMetadata): AuditResult {
  const violations: AuditViolation[] = [];

  for (const rule of AUDIT_RULES) {
    const violation = rule.check(content, meta);
    if (violation) {
      violations.push(violation);
    }
  }

  const errors = violations.filter((v) => v.severity === 'error');
  const warnings = violations.filter((v) => v.severity === 'warn');
  const infos = violations.filter((v) => v.severity === 'info');

  return {
    passed: errors.length === 0,
    violations,
    errors,
    warnings,
    infos,
    totalChecks: AUDIT_RULES.length,
    passedChecks: AUDIT_RULES.length - violations.length,
  };
}

/**
 * Format an audit result as a human-readable string for terminal output.
 */
export function formatAuditResult(result: AuditResult): string {
  const lines: string[] = [];

  lines.push(`Audit complete: ${result.passedChecks}/${result.totalChecks} checks passed`);
  lines.push('');

  if (result.errors.length > 0) {
    lines.push(`Errors (${result.errors.length}):`);
    for (const v of result.errors) {
      lines.push(`  ✖ [${v.ruleId}] ${v.message}`);
      if (v.suggestion) lines.push(`    → ${v.suggestion}`);
    }
    lines.push('');
  }

  if (result.warnings.length > 0) {
    lines.push(`Warnings (${result.warnings.length}):`);
    for (const v of result.warnings) {
      lines.push(`  ⚠ [${v.ruleId}] ${v.message}`);
      if (v.suggestion) lines.push(`    → ${v.suggestion}`);
    }
    lines.push('');
  }

  if (result.infos.length > 0) {
    lines.push(`Suggestions (${result.infos.length}):`);
    for (const v of result.infos) {
      lines.push(`  ℹ [${v.ruleId}] ${v.message}`);
      if (v.suggestion) lines.push(`    → ${v.suggestion}`);
    }
    lines.push('');
  }

  if (result.passed && result.warnings.length === 0) {
    lines.push('✔ AGENTS.md looks great!');
  } else if (result.passed) {
    lines.push('✔ No errors found. Address warnings to improve agent comprehension.');
  } else {
    lines.push('✖ AGENTS.md has errors. Run `agents-md-linter fix` to patch missing sections.');
  }

  return lines.join('\n');
}
