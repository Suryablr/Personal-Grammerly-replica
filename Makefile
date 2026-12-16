SHELL := /bin/bash

.PHONY: up down logs test frontend-build

up:
	bash scripts/start.sh

down:
	bash scripts/stop.sh

logs:
	docker compose logs -f

test:
	cd backend && python -m pytest -q

frontend-build:
	cd apps/web && npm install && npm run build
