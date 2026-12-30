"""Serve the compiled local client and the API from a single origin."""

from pathlib import Path

from fastapi.staticfiles import StaticFiles

from .main import app

client = Path(__file__).resolve().parents[2] / "frontend" / "dist"
app.mount("/", StaticFiles(directory=client, html=True), name="client")
