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

## Coming-soon stage: deploy to Hetzner

For now only the frontend runs in production, behind Caddy (automatic HTTPS). Files: `deploy/web/compose.yml`
and `deploy/web/Caddyfile`. The full stack (`docker-compose.prod.yml`) comes later.

### CI/CD (GitHub Actions)

- `.github/workflows/ci.yml`: on every pull request and on pushes to `develop`/`main`: `npm ci`, lint, build,
  and a test build of the frontend Docker image. Uses no secrets, so it is safe for pull requests from forks.
- `.github/workflows/deploy.yml`: on pushes to `main` (or run by hand): builds the frontend image, pushes it to
  GitHub Container Registry as `ghcr.io/<owner>/portfolio-frontend:<sha>` and `:latest`, copies the compose
  file and Caddyfile to `/opt/portfolio` on the server over SSH, writes `/opt/portfolio/.env`, pulls and
  restarts, then checks that `https://<DOMAIN>` answers. Roll back by re-running an older successful run.
- `.github/dependabot.yml`: weekly update PRs for actions, npm and the Docker base image.

### One-time server setup (Ubuntu on a Hetzner VPS)

```bash
# as root on the new server
adduser --disabled-password --gecos "" deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
# paste the PUBLIC deploy key (see below) into /home/deploy/.ssh/authorized_keys, owned by deploy, mode 600
curl -fsSL https://get.docker.com | sh
usermod -aG docker deploy
install -d -o deploy -g deploy /opt/portfolio
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw allow 443/udp && ufw enable
```

Also disable SSH password login (`PasswordAuthentication no` in `/etc/ssh/sshd_config`) and keep the Hetzner
firewall in line with ufw. DNS: `A` records for `boniho.dev` and `www.boniho.dev` pointing to the server IP.

### One-time GitHub setup

1. Make a key pair used only for deploys, on your computer: `ssh-keygen -t ed25519 -f deploy_key -C github-deploy`.
   The `.pub` file goes to the server (above); the private key goes to GitHub. Never commit either.
2. Settings > Environments > New environment `production`:
   - Deployment branches: only `main`.
   - Variable `DOMAIN` = `boniho.dev`.
   - Secrets `SSH_HOST` (server IP), `SSH_USER` (`deploy`), `SSH_PRIVATE_KEY` (contents of `deploy_key`),
     `SSH_KNOWN_HOSTS` (output of `ssh-keyscan -t ed25519 <server-ip>`).
3. After the first deploy, the package `portfolio-frontend` appears under your GitHub profile > Packages. It is
   private by default; the workflow logs in to pull it, so it can stay private or be made public.

### Other projects on the same server

Caddy here owns ports 80 and 443. The API of Plated (repository `plated`, folder `infra/`) runs as its own compose
project and joins the Docker network `web`; the block `api.plated.{$DOMAIN}` in `deploy/web/Caddyfile` sends its
traffic there. DNS: an `A` record `api.plated` pointing to the same server.

### App pages

Every app has its own pages in English and Ukrainian (`/uk/...`), all built from one content file:
`/<app>` (presentation), `/<app>/privacy`, `/<app>/terms`, `/<app>/delete-account` and `/<app>/support`.
Use these links in App Store Connect and Google Play Console.

To add an app: copy `frontend/src/content/apps/plated.ts`, change the texts, add it to the list in
`frontend/src/content/apps/index.ts` and put `icon.png` in
`frontend/public/apps/<app>/` and the screens in its `en/` and `uk/` folders (780 x 1688 px).
Do not change the address of a released app: installed versions and the stores link to it.

### Contacts on the page

Edit `frontend/src/content/site.ts`: email, Telegram and LinkedIn links (an empty value hides the link).
