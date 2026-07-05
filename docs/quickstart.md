# Quickstart

Get started with `agents-md-linter` in less than a minute.

## 1. Scan and Generate

Run the `init` command at the root of your repository:

```bash
npx agents-md-linter init
```

The linter will scan your project, detect your stack (e.g., Next.js, Python, monorepo), find your build/test commands, and generate a draft `AGENTS.md` file.

## 2. Fill in the Blanks

Open the newly generated `AGENTS.md` file in your editor.

Search for `TODO` and fill in the missing project-specific details:
- Describe what the project does in the "Project Overview".
- List any specific "Coding Conventions".
- Note any "Common Mistakes" you want AI agents to avoid.

## 3. Audit

Verify that your `AGENTS.md` meets all required standards:

```bash
npx agents-md-linter audit
```

If any required sections are missing or too vague, the auditor will let you know.

## 4. Commit

Commit the `AGENTS.md` file to your repository. 

AI coding agents like Claude Code, Cursor, and OpenHands will automatically read this file to understand your repository context, commands, and rules.
