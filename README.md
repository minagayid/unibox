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

From the repository root with the same virtual environment active, run `make setup`, then `make test` and `make build`. The tests call FastAPI in process and exercise the client with a mocked health request. The build checks the Python modules and the TypeScript application imported by `frontend/src/main.tsx`, then writes the client to `frontend/dist`. Run `make dev` to launch both processes together.

The experimental stores in `frontend/src/stores` still reference absent service and type modules. They are outside the application entry point. Run `npm --prefix frontend run typecheck:all` to see those unresolved dependencies separately. The desktop packaging scripts and Docker targets are outside this local workflow.

## Stack

The client uses React and TypeScript. The Python service uses FastAPI. The Compose configuration still references a different directory layout. Use the standalone commands above until the container paths are aligned.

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
