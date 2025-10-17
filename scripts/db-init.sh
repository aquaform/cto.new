#!/usr/bin/env bash

set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
COMPOSE_BIN="${COMPOSE_BIN:-docker compose}"
SQL_FILE="${PROJECT_DIR}/infrastructure/db/init.sql"
ENV_FILE="${PROJECT_DIR}/.env"

if [[ ! -f "${SQL_FILE}" ]]; then
  echo "Database init SQL file not found at ${SQL_FILE}" >&2
  exit 1
fi

if [[ -f "${ENV_FILE}" ]]; then
  # shellcheck disable=SC1090
  set -a && source "${ENV_FILE}" && set +a
fi

POSTGRES_USER="${POSTGRES_USER:-app_user}"
POSTGRES_DB="${POSTGRES_DB:-app_db}"

echo "Ensuring postgres service is running..."
${COMPOSE_BIN} up -d postgres

printf 'Waiting for postgres to accept connections'
until ${COMPOSE_BIN} exec -T postgres pg_isready -U "${POSTGRES_USER}" >/dev/null 2>&1; do
  printf '.'
  sleep 2
  # shellcheck disable=SC2015
  ${COMPOSE_BIN} ps postgres >/dev/null 2>&1 || {
    echo "\nPostgres service is not running." >&2
    exit 1
  }
done
echo

echo "Applying database migrations from ${SQL_FILE}"
${COMPOSE_BIN} exec -T postgres psql -v ON_ERROR_STOP=1 -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" -f - < "${SQL_FILE}"

echo "Database initialization complete."
