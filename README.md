# portfolio

Personal developer portfolio site to sell my services; LinkedIn visitors land here.

## Run with Docker (development)

Frontend, backend and Postgres run in separate containers with hot reload
(edits in `frontend/src`, `backend/src` and `backend/prisma` are bind-mounted).

Local configuration lives in a root `.env` file (git-ignored). Create it once with
`cp .env.example .env` and adjust ports or database credentials there; all values have
defaults, so the stack also starts without it.

```bash
docker compose up --build      # start (npm run docker:up)
docker compose up --build -d   # start in the background (npm run docker:up:detached)
docker compose logs -f         # follow logs of all containers (npm run docker:logs)
docker compose down            # stop, keep data (npm run docker:down)
docker compose down -v         # stop and reset the database volume (npm run docker:reset)
```

From the repo root, `npm run docker:up` starts all three containers (frontend, backend, Postgres) with one
command. Note that `npm run dev` is different: it runs frontend and backend directly on the host without Docker.

- Frontend: http://localhost:3000
- Backend health: http://localhost:3001/api/health
- Postgres: localhost:5432 (user/password/db `portfolio`), data in the named volume `db-data`

Prisma migrations (`prisma migrate deploy`) run automatically when the backend starts.
After changing dependencies in a `package.json`, rebuild with `docker compose up --build`.

## Production skeleton

`docker-compose.prod.yml` runs `db`, `backend`, `frontend` and `caddy` (automatic HTTPS, see `Caddyfile`)
using images `ghcr.io/<GHCR_OWNER>/<GHCR_REPO>-backend|-frontend:<IMAGE_TAG>`. Copy `.env.example` to `.env`
on the server and fill in the values; no secrets are stored in the repo. Validate with:

```bash
docker compose -f docker-compose.prod.yml --env-file .env.example config
```

Build the images from the repo root with `docker build -f backend/Dockerfile --target prod .` and
`docker build -f frontend/Dockerfile --target prod --build-arg NEXT_PUBLIC_API_URL=https://<domain>/api .`.
The CI/CD workflow and server provisioning are not part of this skeleton.

### Placeholder prod compose

`docker-compose.prod.placeholder.yml` is a **placeholder only, not for real deployment**. It is separate from
`docker-compose.prod.yml` (the skeleton above, unchanged) and uses its own `PLACEHOLDER_*` variables (see
`.env.example`). Before use, resolve the `TODO` comments in the file: set the real GHCR image names and tag
(`ghcr.io/OWNER/...:TAG`), strong Postgres credentials, and the domain for Caddy (existing `Caddyfile`).
