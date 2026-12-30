# UniBox

[Launch UniBox](#quick-start) · [Review the stack](#stack) · [Find the services](#project-structure)

UniBox pairs a React development workspace with a FastAPI service. The two components can be started separately for local evaluation.

![UniBox local services panel with a connection test and example JSON response](docs/previews/overview.jpg)

*Start the API and use Check connection to test the development proxy. The example JSON shows what a healthy response looks like.*

## Check the services independently

```mermaid
flowchart LR
    A["Local checkout"] --> B["FastAPI"] --> C["Health response"]
    A --> D["Vite client"]
    style A fill:#16324f,stroke:#16324f,color:#fff
    style C fill:#d1fae5,stroke:#0f766e,color:#134e4a
```

Use the standalone entry points below. The backend exposes a small status endpoint. A successful response verifies the backend process only.

## Quick Start

From the repository root, use Python 3.11+ in a virtual environment.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install fastapi uvicorn
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000
```

Visit [the health endpoint](http://127.0.0.1:8000/health). Expect `{"status":"ok"}`. In a second terminal, start the client with Node.js and npm.

```bash
cd frontend
npm install --ignore-scripts --legacy-peer-deps
npm run dev
```

Open the local URL printed by Vite. Select **Check connection**. With the backend running, expect **Connected · status ok**. Stop the backend and retry to check the unavailable state. The right panel always shows the expected response. The development proxy forwards the health request to 127.0.0.1 on port 8000.

## Build and test locally

From the repository root with the same virtual environment active, run `make setup`, then `make test` and `make build`. The tests call FastAPI in process and exercise the client with a mocked health request. The build checks the Python modules and the complete TypeScript source tree, then writes the client to `frontend/dist`. Run `make dev` to launch both processes together.

The experimental stores accept explicit service implementations through Redux Toolkit's `thunk.extraArgument`. Missing services return an error. The local dashboard does not enable agent execution or chat. Use `make typecheck` for all TypeScript sources. Desktop packaging remains experimental.

## Local container

Stop any process using port 8000. With Docker Compose v2 running, use `make docker-up`. Open [the dashboard](http://127.0.0.1:8000/) and select **Check connection**. Run `docker compose ps` to inspect health and `make docker-down` to stop the service.

The image builds the client and serves it from the same origin as FastAPI. Only the loopback port is published. No provider keys, Redis or Postgres services are required.

## Stack

The client uses React and TypeScript. The Python service uses FastAPI.

## Project Structure

```
unibox/
├── backend/app/      # FastAPI backend
├── frontend/         # React/TypeScript frontend
├── tests/            # Test suite
├── Dockerfile        # Container image
├── docker-compose.yml
└── Makefile          # Dev commands
```

## License

MIT
