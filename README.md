# IELTS Mock Frontend

A Next.js + Tailwind CSS frontend for the IELTS mock test API.

- API base URL (configurable): `NEXT_PUBLIC_API_URL` (default `http://127.0.0.1:8000`).
- Uses an auto-generated OpenAPI client (openapi-typescript-codegen) wrapped in a thin `src/lib/api.js` layer.
- Clean separation: routes in `src/app`, UI components in `src/components`, data layer in `src/lib`.

## Stack
- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4
- openapi-typescript-codegen (generated client under `src/lib/client`)
- Node 20

## Prerequisites
- Node.js 18+ (Node 20 recommended)
- Running backend API at `http://127.0.0.1:8000` (FastAPI per provided OpenAPI), or set `NEXT_PUBLIC_API_URL` to your API.

## Local Development
1. Install dependencies:
   - npm ci
2. (Optional) Generate OpenAPI client (if backend schema changed):
   - npm run gen:api
3. Start dev server:
   - npm run dev
4. Open http://localhost:3000

Environment:
- Override API URL if your backend is not at the default:
  - PowerShell (Windows): `$env:NEXT_PUBLIC_API_URL="http://127.0.0.1:8001"; npm run dev`
  - Bash: `NEXT_PUBLIC_API_URL=http://127.0.0.1:8001 npm run dev`

## Production Build (local)
- npm run build
- npm start

## Docker
We provide a multi-stage Dockerfile (standalone Next.js runtime) and a docker-compose file.

### Build and run with Docker
- docker build -t ielts-mock-front .
- docker run --rm -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://host.docker.internal:8000 \
  ielts-mock-front

Notes:
- `host.docker.internal` lets the container access the host machine API (Docker Desktop on Windows/macOS). On Linux, replace with your host IP or network.

### Using docker-compose
- docker compose up --build web
- Open http://localhost:3000

To run dev mode inside Docker with live-reload:
- docker compose up web-dev

The `web-dev` service will:
- Mount the project into `/app`
- Install dependencies and run `next dev` on 0.0.0.0
- Use polling for reliable file watching in Docker on Windows/WSL

## Project Structure
- `src/app` — app routes: `/`, `/admin`, `/results`, `/results/[id]`
- `src/components` — presentational components (Navbar, forms, cards, etc.)
- `src/lib/api.js` — thin wrapper around generated OpenAPI client
- `src/lib/client` — generated client (do not edit)
- `src/lib/utils.js` — utilities (e.g., `shuffleArray`)

## Workflow
- Update backend -> run `npm run gen:api` to sync client.
- Keep layout-only elements in `app/layout.js`.
- Keep components stateless/presentational where possible.

## Troubleshooting
- If /results is empty, ensure backend exposes finished sessions at GET `/sessions/` and session results at `/sessions/{id}/results`.
- Ensure `NEXT_PUBLIC_API_URL` matches your backend address in browser context (CORS, network access).
