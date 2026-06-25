# Delve

A full-stack interactive exploration platform built as a TypeScript monorepo with npm workspaces.

## Architecture

| Package | Description | Port |
|---------|-------------|------|
| `@delve/engine` | Shared game/exploration engine logic | — |
| `@delve/server` | Node.js + Express API server | 3001 |
| `@delve/client` | Vite + React frontend | 5173 |

## Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (ships with Node 18+)
- **Docker** & **Docker Compose** (for the PostgreSQL database)

## Getting Started

### 1. Clone and install

```bash
git clone <repo-url> delve
cd delve
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and set a real `JWT_SECRET`. The other defaults work for local development.

### 3. Start the database

```bash
docker compose up -d db
```

### 4. Run in development

Open two terminals:

```bash
# Terminal 1 — API server
npm run dev:server

# Terminal 2 — Frontend dev server
npm run dev:client
```

The client runs at [http://localhost:5173](http://localhost:5173) and the server at [http://localhost:3001](http://localhost:3001).

### 5. Build all packages

```bash
npm run build
```

This builds `@delve/engine` → `@delve/server` → `@delve/client` in dependency order.

## Docker Compose (full stack)

To run the entire stack in containers:

```bash
docker compose up --build
```

This starts:

- **db** — PostgreSQL 16 on port 5432
- **server** — API on port 3001 (waits for db health check)
- **client** — Frontend on port 5173

## Project Structure

```
delve/
├── packages/
│   ├── engine/      # @delve/engine — shared logic
│   ├── server/      # @delve/server — API server
│   └── client/      # @delve/client — React frontend
├── docker-compose.yml
├── tsconfig.base.json
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://delve_user:delve_pass@localhost:5432/delve_db` |
| `JWT_SECRET` | Secret for signing JWT tokens | *(must be set)* |
| `PORT` | Server listen port | `3001` |
| `ALLOWED_ORIGINS` | CORS allowed origins (comma-separated) | `http://localhost:5173` |
| `POSTGRES_USER` | PostgreSQL user (docker-compose) | `delve_user` |
| `POSTGRES_PASSWORD` | PostgreSQL password (docker-compose) | `delve_pass` |
| `POSTGRES_DB` | PostgreSQL database name (docker-compose) | `delve_db` |

## License

This project is **private and proprietary**. All rights reserved. Unauthorized copying, distribution, or modification is strictly prohibited.
