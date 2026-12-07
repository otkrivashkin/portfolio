# Build context is the repository root (npm workspaces share one package-lock.json):
#   docker build -f backend/Dockerfile --target dev .
ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-slim AS deps
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl ca-certificates \
    && apt-get clean
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json frontend/package.json
COPY backend/package.json backend/package.json
# postinstall runs "prisma generate", which needs the schema
COPY backend/prisma backend/prisma
RUN npm ci -w backend --include-workspace-root=false

# Development: sources are bind-mounted by docker-compose.yml for hot reload
FROM deps AS dev
WORKDIR /app/backend
COPY backend/ ./
EXPOSE 3001
CMD ["sh", "-c", "npx prisma migrate deploy && npm run dev"]

FROM deps AS build
WORKDIR /app/backend
COPY backend/ ./
RUN npm run build

# Production: compiled app, migrations applied on start
FROM deps AS prod
ENV NODE_ENV=production PORT=3001
WORKDIR /app/backend
COPY --from=build /app/backend/dist ./dist
COPY backend/package.json ./
COPY backend/prisma ./prisma
USER node
EXPOSE 3001
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main"]
