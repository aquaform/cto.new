SHELL := /bin/bash
COMPOSE ?= docker compose

.PHONY: compose-up compose-down compose-stop compose-logs compose-db-init

compose-up:
	$(COMPOSE) up -d --build

compose-down:
	$(COMPOSE) down --remove-orphans

compose-stop:
	$(COMPOSE) stop

compose-logs:
	$(COMPOSE) logs -f

compose-db-init:
	./scripts/db-init.sh
