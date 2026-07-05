# Contributing to agents-md-linter

Thank you for your interest in contributing! This document describes how to get started.

## Code of Conduct

Be respectful, constructive, and inclusive. We follow the [Contributor Covenant](https://www.contributor-covenant.org/).

## Getting Started

1. Fork the repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/agents-md-linter.git
   cd agents-md-linter
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build the project:
   ```bash
   npm run build
   ```
5. Run tests to verify your setup:
   ```bash
   npm test
   ```

## Development Workflow

- All source code lives in `src/`.
- Detectors belong in `src/detectors/` — each detector is a single-purpose module.
- Tests live in `tests/` and mirror the `src/` structure.
- Use `npm run dev` for watch mode during development.

## Submitting a Pull Request

1. Create a feature branch: `git checkout -b feat/my-feature`
2. Make your changes with clear, focused commits.
3. Add or update tests for any changed behaviour.
4. Run `npm test` and `npm run lint` — both must pass.
5. Open a PR against `main` with a clear description of what and why.

## Adding a New Detector

1. Create `src/detectors/detect-<name>.ts`.
2. Export a function matching the `Detector` interface in `src/scanner.ts`.
3. Register it in `src/scanner.ts`.
4. Add tests in `tests/scanner.test.ts`.

## Reporting Bugs

Open a GitHub issue with:
- A minimal reproduction case.
- The output of `npx agents-md-linter print` in the affected repo.
- Your Node.js version (`node --version`).

## Roadmap Contributions

Check the [Roadmap section in README.md](README.md#roadmap) for planned features. Comment on an issue before starting large work to avoid duplication.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
