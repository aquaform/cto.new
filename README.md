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

Copy the example environment variables file and adjust as needed:

```bash
cp .env.example .env
```

The example file includes settings for the frontend API base URL as well as the FastAPI service host and port. The FastAPI service also reads configuration from environment variables using `pydantic-settings`; a service-specific `.env.example` is available under `services/ml`.

### Running the Applications

```bash
# Run the Next.js web app
pnpm dev:web

# In another terminal, run the FastAPI service
cd services/ml
poetry run uvicorn ml_service.main:app --reload
```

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
