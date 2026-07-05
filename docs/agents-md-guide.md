# The AGENTS.md Guide

## What is AGENTS.md?

`AGENTS.md` is a repository-level instruction file designed specifically for AI coding agents. 

Just as `README.md` helps human developers understand a project, `AGENTS.md` helps AI agents (like Claude Code, Cursor, Aider, OpenHands, and Devin) navigate, build, and modify the codebase safely and correctly.

## Why do I need one?

When you unleash an AI agent in a repository, it needs to know:
- How to run tests to verify its changes.
- Which files are generated and should be ignored.
- Where environment variables are stored.
- What coding conventions it should follow.

Without this context, agents often guess incorrectly — running `npm test` when you use `pytest`, or modifying compiled output in `dist/` instead of source files.

## Required Sections

A high-quality `AGENTS.md` should include:

1. **Project Overview**: What the project does.
2. **Repository Structure**: Key directories.
3. **Setup Instructions**: How to install dependencies.
4. **Development Commands**: How to build and run the dev server.
5. **Testing Instructions**: How to run the test suite.
6. **Coding Conventions**: Linting rules and architectural patterns.
7. **Security and Secrets**: Explicit warnings about committing credentials.
8. **Files and Folders to Avoid**: Paths the agent should ignore.
9. **PR Guidelines**: Expectations for pull requests.
10. **Common Mistakes**: Project-specific pitfalls to avoid.

Use `agents-md-linter init` to generate a template containing all these sections automatically.
