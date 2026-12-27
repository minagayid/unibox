# UniBox

[Launch UniBox](#quick-start) · [Review the stack](#stack) · [Find the services](#project-structure)

UniBox pairs a React development workspace with a FastAPI service. The two components can be started separately for local evaluation.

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
npm install
npm run dev
```

Open the local URL printed by Vite.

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
