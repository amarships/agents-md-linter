# Audit Rules

The `agents-md-linter audit` command runs a suite of checks against your `AGENTS.md` file.

## Error Rules

These rules will cause the audit to fail (exit code 1).

| Rule ID | Description |
|---------|-------------|
| `missing-project-overview` | Requires a "Project Overview" heading. |
| `missing-install-command` | Requires an install command (e.g., `npm install`) in a code block. |
| `missing-test-command` | Requires a test command in a code block (if tests are detected in the repo). |
| `missing-security-section` | Requires a "Security" or "Secrets" heading. |

## Warning Rules

These rules indicate missing best practices. They will not fail the audit unless `--strict` is passed.

| Rule ID | Description |
|---------|-------------|
| `missing-lint-command` | Requires lint/build commands if detectable in the repo. |
| `missing-files-to-avoid` | Requires a section listing files/folders to avoid. |
| `missing-pr-guidelines` | Requires a section on PR or contribution guidelines. |
| `vague-overview` | Requires the project overview to be at least 20 words long. |
| `missing-env-vars` | Warns if `.env` files exist but are not mentioned in `AGENTS.md`. |

## Info Rules

These are helpful suggestions.

| Rule ID | Description |
|---------|-------------|
| `missing-generated-files` | Suggests mentioning generated files or build artifacts. |
