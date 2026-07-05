# Launch Materials

This document contains the copy for launching `agents-md-linter` across various platforms.

---

## 1. X/Twitter Launch Post

**Thread:**

**Tweet 1:**
Stop letting AI coding agents guess how your repo works. 🛑🤖

Just like humans need a README.md, AI agents need an AGENTS.md.

Today I'm open-sourcing `agents-md-linter`: a CLI tool that scans your repo and generates the perfect instruction manual for Claude, Cursor, and Devin. 👇

**Tweet 2:**
If you've ever watched an AI agent:
❌ Run `npm test` when you use `pytest`
❌ Edit compiled files in `dist/`
❌ Hallucinate environment variables

It's because they lack context. `AGENTS.md` fixes this by explicitly documenting your setup, commands, and security rules.

**Tweet 3:**
How it works:
Run `npx agents-md-linter init`

It scans your local repo (no network calls, no API keys), detects your stack (Next.js, Python, monorepos, etc.), and generates a draft `AGENTS.md` with your exact build and test commands.

**Tweet 4:**
It also includes an auditor! 

Run `npx agents-md-linter audit` to ensure your `AGENTS.md` has all required sections (like explicit warnings never to commit secrets).

Try it now:
💻 `npx agents-md-linter init`
⭐ GitHub: [Link to Repo]

---

## 2. LinkedIn Launch Post

**Post:**

AI coding agents are incredible, but they often stumble on the basics. They run the wrong test commands, modify generated files, or get confused by monorepo structures. Why? Because they don't know your project's rules.

Just as human developers rely on a `README.md` to get started, AI agents need an `AGENTS.md`.

Today, I'm thrilled to open-source **agents-md-linter** — a fast, local CLI tool that bridges this gap.

🔧 **What it does:**
Run `npx agents-md-linter init` at the root of your project. It instantly scans your codebase, detects your tech stack (TypeScript, Python, Next.js, FastAPI, etc.), and generates a comprehensive `AGENTS.md` file. 

This file explicitly tells tools like Cursor, Claude Code, and OpenHands:
✅ How to install dependencies and run tests
✅ Which files and folders to avoid
✅ Where secrets live (and to never commit them)
✅ Your specific coding conventions

It also includes an `audit` command to ensure your instructions stay up-to-date as your project evolves. It's fully local, deterministic, and requires no API keys.

Make your repository AI-ready today. Check it out on GitHub and let me know what you think!

🔗 GitHub: [Link to Repo]
💻 Try it: `npx agents-md-linter init`

#OpenSource #DeveloperTools #AI #Coding #TypeScript #Productivity

---

## 3. Hacker News "Show HN"

**Title:**
Show HN: agents-md-linter – Generate an AGENTS.md file for AI coding agents

**Description:**
Hey HN,

I've been using AI coding agents (Cursor, Claude Code, Aider) a lot lately, and I noticed they constantly make the same context errors: running `npm test` in a Python project, modifying `dist/` folders, or struggling with monorepo dependency installation.

To fix this, I started adding an `AGENTS.md` file to my repos—basically a README specifically written for LLMs, detailing commands, conventions, and security boundaries.

Today I'm releasing `agents-md-linter`. It's a zero-dependency (mostly) CLI tool that scans your repository, detects your stack (Node, Python, frameworks, test runners), and generates a comprehensive `AGENTS.md` draft. It also includes an `audit` command to ensure existing files contain necessary safety warnings (like "never commit secrets").

It runs entirely locally, does not use LLMs to do the scanning, and never reads the contents of secret files.

You can try it without installing via: `npx agents-md-linter init`

Repo: [Link to Repo]

Would love your feedback on the generated structure and any edge cases in stack detection!

---

## 4. Product Hunt Description

**Tagline:**
Make your repo understandable to AI coding agents.

**Description:**
AI coding agents are powerful, but they can't read your mind. When dropped into a new repository, they often guess how to build, test, and navigate your code—leading to broken builds, edited artifacts, and wasted tokens.

**agents-md-linter** solves this by standardising the `AGENTS.md` file. 

Just like a README is for humans, AGENTS.md is an instruction manual for AI (Cursor, Claude Code, Devin, etc.).

**Features:**
✨ **Auto-generation:** Run `npx agents-md-linter init` to scan your repo. It detects your languages, frameworks, package managers, and commands, generating a tailored draft instantly.
🔍 **Auditing:** Run `npx agents-md-linter audit` to check your existing AGENTS.md against best practices (ensuring you have security warnings and test instructions).
🛠️ **Stack Detection:** Out-of-the-box support for Node.js, Python, Next.js, FastAPI, monorepos, and more.
🔒 **Secure & Local:** Runs entirely on your machine. No API keys required, and it never reads the contents of your secret files.

Stop fighting with your AI agent over project context. Give it an AGENTS.md.
