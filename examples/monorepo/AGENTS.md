# AGENTS.md

## Project Overview

This is a full-stack Turborepo monorepo containing a Next.js frontend, an Express backend API, and shared TypeScript packages.

**Detected stack:** typescript, nextjs, express

This is a **monorepo**. Multiple packages or apps live under a single root.

## Repository Structure

This is a monorepo. Key top-level directories:

```
.
├── apps/
│   ├── web/           # Next.js frontend
│   └── api/           # Express backend
├── packages/
│   ├── ui/            # Shared React components
│   ├── config/        # Shared ESLint/TS configs
│   └── types/         # Shared TypeScript interfaces
└── ...
```

## Setup Instructions

1. Clone the repository.
2. Install dependencies at the root:
   ```bash
   pnpm install
   ```

## Development Commands

**Build:**
- `pnpm build` (runs `turbo run build`)

Start all development servers:
```bash
pnpm dev
```

## Testing Instructions

Run all tests across the monorepo:

```bash
pnpm test
```

## Coding Conventions

- Do not introduce circular dependencies between packages.
- Shared logic must go in `packages/`, not directly cross-imported between apps.
- Run `pnpm lint` and `pnpm format` before committing.

## Security and Secrets

**Never commit secrets, API keys, tokens, or credentials to this repository.**

- Check individual app directories for `.env.example` files.

## Files and Folders to Avoid

- `dist/` and `.next/` directories in any workspace.
- `node_modules/` (both root and workspace-level).
- `pnpm-lock.yaml` — only update via `pnpm install` at the root.

## Common Mistakes

- Installing a dependency at the root when it should be in a specific workspace (e.g., `cd apps/web && pnpm add x`).
- Forgetting to export a new component from `packages/ui/src/index.ts`.
