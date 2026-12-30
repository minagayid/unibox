.PHONY: setup dev build test typecheck clean docker-up docker-down lint format

setup:
	npm install --ignore-scripts --legacy-peer-deps
	npm --prefix frontend install --ignore-scripts --legacy-peer-deps
	python -m pip install fastapi uvicorn pytest httpx

dev build test typecheck:
	npm run $@

lint:
	npm run lint
	python -m ruff check backend tests

format:
	python -m ruff format backend tests

docker-up:
	docker compose up -d --build

docker-down:
	docker compose down

clean:
	rm -rf frontend/dist frontend/node_modules node_modules
