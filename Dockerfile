FROM node:22-slim AS client
WORKDIR /build
COPY frontend/package.json ./
RUN npm install --ignore-scripts --legacy-peer-deps --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

FROM python:3.12-slim AS local
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
RUN python -m pip install --no-cache-dir fastapi uvicorn
COPY backend/app/ backend/app/
COPY --from=client /build/dist/ frontend/dist/
USER 10001:10001
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "backend.app.bundle:app", "--host", "0.0.0.0", "--port", "8000"]
