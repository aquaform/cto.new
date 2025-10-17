# Bootstrap Monorepo

This repository is a monorepo that combines a Next.js 15 web application with a FastAPI-based machine learning service. It provides a baseline development environment with shared tooling, formatting, and linting.

## Project Structure

```
.
├── apps
│   └── web/              # Next.js 15 App Router frontend
├── services
│   └── ml/               # FastAPI ML microservice managed with Poetry
├── .husky/               # Git hooks powered by Husky
├── pnpm-workspace.yaml   # pnpm workspace definition
├── package.json          # Monorepo level tooling and scripts
└── README.md
```

### apps/web
- Next.js 15 App Router project configured with TypeScript, TailwindCSS, and Zustand.
- Uses pnpm for dependency management and shares formatting/linting rules via the workspace.
- Includes a sample counter component backed by a Zustand store to demonstrate state management.

### services/ml
- FastAPI service scaffolded with Poetry using a src/ package layout.
- Includes configuration loading via `pydantic-settings`, a `/api/health` endpoint, and development tooling powered by Ruff and Black.
- Contains an example pytest test case to validate the health endpoint.

## Getting Started

### Prerequisites
- **Node.js** >= 18.
- **pnpm** >= 8.x (a workspace is already configured).
- **Python** >= 3.11 and **Poetry** >= 1.8 for the ML service.
- **Docker** >= 24 and **Docker Compose** for the containerized workflow.

### Install Dependencies

```bash
# Install JavaScript/TypeScript dependencies
pnpm install

# Set up husky hooks
pnpm prepare

# Install Python dependencies for the ML service
cd services/ml
poetry install
```

### Environment Variables

Copy the example environment variables files and adjust as needed:

```bash
cp .env.example .env
cp apps/web/.env.local.example apps/web/.env.local
cp services/ml/.env.example services/ml/.env
```

Populate the files with the appropriate credentials (for example your OpenRouter API key) before starting the stack. The backend settings are read via `pydantic-settings`, while the frontend consumes the `.env.local` file through Next.js.

### Running the Applications

```bash
# Run the Next.js web app
pnpm dev:web

# In another terminal, run the FastAPI service
cd services/ml
poetry run uvicorn ml_service.main:app --reload
```

### Containerized Workflow

The repository ships with Dockerfiles and a `docker-compose.yml` that stand up the full stack (Next.js, FastAPI, PostgreSQL, Weaviate, and Neo4j).

```bash
# Build and start the stack in the background
make compose-up

# (Optional) tail container logs
make compose-logs

# Apply bootstrap SQL against the PostgreSQL instance
make compose-db-init

# Tear the stack down when finished
make compose-down
```

Service | URL                   | Notes
--------|------------------------|-------------------------------------
Next.js | http://localhost:3000  | Frontend application
FastAPI | http://localhost:8000  | Backend API root (`/api/health`)
Weaviate| http://localhost:8080  | Vector database REST API
Neo4j   | http://localhost:7474  | Neo4j Browser (Bolt available at 7687)
Postgres| localhost:5432         | Standard PostgreSQL connection

### Linting and Formatting

```bash
# Lint all JavaScript/TypeScript files
pnpm lint

# Format files with Prettier
pnpm format

# Ruff, Black, and pytest are available within the FastAPI service
cd services/ml
poetry run ruff check .
poetry run black .
poetry run pytest
```

## Testing

- Frontend linting is handled via ESLint and Tailwind-aware Prettier formatting.
- Backend testing uses pytest with HTTPX for FastAPI endpoint validation.

## Contributing

Before committing changes, Husky runs lint-staged to verify formatting and linting. Ensure both pnpm and Poetry toolchains are installed and up to date.
