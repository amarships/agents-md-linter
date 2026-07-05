# AGENTS.md

> This file contains instructions for AI coding agents working in this repository.

## Project Overview

This is a Python backend service built with FastAPI. It provides REST APIs for user management and data processing, connecting to a PostgreSQL database via SQLAlchemy.

**Detected stack:** python, fastapi

## Repository Structure

```
.
├── app/
│   ├── api/           # FastAPI route handlers
│   ├── core/          # Configuration and security
│   ├── models/        # SQLAlchemy database models
│   └── services/      # Business logic
├── tests/             # Pytest test suite
├── alembic/           # Database migrations
└── ...
```

## Setup Instructions

**Prerequisites:** Python ≥ 3.10.

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd <repo-name>
   ```

2. Install dependencies:
   ```bash
   poetry install
   ```

3. Copy the environment variable template:
   ```bash
   cp .env.example .env
   ```

## Development Commands

Start the development server:
```bash
poetry run uvicorn app.main:app --reload
```

## Testing Instructions

Test framework: **pytest**

Run all tests:

```bash
poetry run pytest
```

> Ensure the test database is running before executing tests.

## Coding Conventions

**Lint/format tools:** ruff, black, mypy

**Lint and format commands:**
- `poetry run ruff check .`
- `poetry run black .`
- `poetry run mypy .`

- Use Python type hints (`typing`) for all function arguments and return values.
- Follow PEP 8 naming conventions.
- Keep FastAPI route handlers thin; move business logic to `app/services/`.

## Security and Secrets

**Never commit secrets, API keys, tokens, or credentials to this repository.**

Environment variables are documented in `.env.example`.

- Do not hard-code database URIs or JWT secrets.
- Always use the `app.core.config.Settings` class to access environment variables.

## Files and Folders to Avoid

- `__pycache__/`
- `.pytest_cache/`
- `.mypy_cache/`
- `.env`
- `poetry.lock` — only update via the package manager

## Common Mistakes

- Forgetting to generate an Alembic migration after changing a SQLAlchemy model.
- Using synchronous database calls in `async def` route handlers.
