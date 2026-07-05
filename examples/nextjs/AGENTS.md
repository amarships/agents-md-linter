# AGENTS.md

> This file contains instructions for AI coding agents (Claude, Cursor, etc.) working in this repository.

## Project Overview

This is a Next.js 14 web application using the App Router, React Server Components, and Tailwind CSS. It serves as the primary marketing site and user dashboard.

**Detected stack:** typescript, nextjs, react

## Repository Structure

```
.
├── src/
│   ├── app/           # Next.js App Router pages and layouts
│   ├── components/    # Reusable React components
│   ├── lib/           # Utility functions and shared logic
│   └── styles/        # Global CSS and Tailwind config
├── public/            # Static assets
└── ...
```

## Setup Instructions

**Prerequisites:** Node.js ≥ 18.

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd <repo-name>
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Copy the environment variable template and fill in required values:
   ```bash
   cp .env.example .env.local
   # Edit .env.local — never commit real secrets
   ```

## Development Commands

**Build:**
- `pnpm build`

Start the development server:
```bash
pnpm dev
```

## Testing Instructions

Test framework: **jest**

Run all tests:

```bash
pnpm test
```

> Always run tests before opening a pull request. Do not modify test snapshots without understanding the change.

## Coding Conventions

**Lint/format tools:** eslint, prettier

**Lint and format commands:**
- `pnpm lint`
- `pnpm format`

- Use React Server Components by default. Add `'use client'` only when interactivity or hooks are required.
- Keep components small and single-purpose.
- Use Tailwind CSS for all styling.

## Security and Secrets

**Never commit secrets, API keys, tokens, or credentials to this repository.**

Environment variables are documented in `.env.example`. Copy it to `.env.local` and fill in real values locally.

- Do not log secret values, even in debug output.
- Do not hard-code credentials in source files.

## Files and Folders to Avoid

The following files and directories should **not** be modified by agents unless explicitly instructed:

- `.next/` — compiled Next.js output
- `node_modules/` — managed by the package manager
- `.env.local` — local secrets, never read or modify
- `pnpm-lock.yaml` — only update via the package manager

## PR Guidelines

- Keep pull requests focused on a single concern.
- All CI checks must pass before requesting review.
- Squash commits before merging.

## Common Mistakes

- Forgetting `'use client'` in components that use `useState` or `useEffect`.
- Importing server-only modules (like `fs` or `database`) into client components.
- Committing `.env.local` or other secret files.
