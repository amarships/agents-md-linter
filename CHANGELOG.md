# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- VS Code extension for inline AGENTS.md linting
- GitHub Actions workflow integration
- Support for Ruby, Go, Rust, and Java stack detection
- `--watch` mode for continuous auditing
- JSON and SARIF output formats

## [0.1.0] - 2024-07-01

### Added
- Initial release of `agents-md-linter`
- `init` command: scan repo and generate a draft `AGENTS.md`
- `audit` command: check an existing `AGENTS.md` for required sections
- `fix` command: patch missing sections in an existing `AGENTS.md`
- `print` command: display detected repo metadata
- Stack detection: Node.js, TypeScript, Next.js, React, Python, FastAPI, Django, Poetry, pnpm, npm, yarn, monorepo, GitHub Actions
- Audit rules: 10 built-in checks covering overview, commands, security, and conventions
- Example `AGENTS.md` files for Next.js, Python, and monorepo projects
- Full documentation in `docs/`
