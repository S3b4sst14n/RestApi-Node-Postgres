# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start development server (hot-reload, loads .env automatically)
npm run dev

# Lint
npm run lint
```

No test suite is configured.

## Environment Setup

Copy `.env.template` to `.env` and start the database:

```bash
docker compose up -d
```

The Docker Compose file spins up a PostgreSQL instance matching the default `.env.template` credentials. Apply the schema from [database/db.sql](database/db.sql) before first use.

## Architecture

The project follows a flat route → controller → db pattern with no ORM.

- [src/index.js](src/index.js) — Express app entry point; mounts all routers under `/users`
- [src/config.js](src/config.js) — Reads env vars; single source of truth for configuration values
- [src/db.js](src/db.js) — Creates a `pg.Pool` using values from config; export this pool wherever queries are needed
- [src/routes/users.routes.js](src/routes/users.routes.js) — Defines the five REST endpoints
- [src/controllers/index.controller.js](src/controllers/index.controller.js) — All query logic; uses raw parameterized SQL (`$1`, `$2` placeholders)

## Key Conventions

- **ES Modules** — the project uses `"type": "module"` in package.json; use `import`/`export`, not `require`.
- **Raw SQL** — no ORM or query builder. Write parameterized queries directly against `pool.query()`.
- **Single resource** — only a `users` table exists ([database/db.sql](database/db.sql)). New resources follow the same route/controller split.
