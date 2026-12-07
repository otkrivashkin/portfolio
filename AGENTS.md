# AGENTS.md

Notes for AI coding agents working in this repository.

<!-- pipeline:conventions:start -->
<!-- Written by Learn the codebase on 2026-12-07 from 2b4299e2. Edit freely: the next run shows you its version before anything is replaced. -->

Also in the manifests (not run while learning; run them when your change needs it):

- test: `npm test` in backend
- build: `npm run build`
- build: `npm run build` in backend

## Stack
| Part | Technology | Where | Docs for this version |
|---|---|---|---|
| Frontend | Next.js 16.0 | frontend | node_modules/next/dist/docs/ |
| Frontend | React 19.2 | frontend | https://react.dev |
| Backend | NestJS 11.0 | backend | https://docs.nestjs.com |
| Backend | Node.js | backend | https://nodejs.org/docs/latest/api/ |
| Database | PostgreSQL | backend/prisma | https://www.postgresql.org/docs/current/ |

## Rules for these versions
- Next.js: Read the guide in node_modules/next/dist/docs/ before using an API; keep the managed nextjs-agent-rules block in AGENTS.md.
- Next.js: Next.js 16 renamed middleware.ts to proxy.ts.
- Next.js: cookies(), headers(), params and searchParams are async; await them.
- Next.js: Server Actions and route handlers are public endpoints: check login and ownership inside each one.
- React: Keep components pure; derive values during render instead of syncing state in useEffect (react.dev: You Might Not Need an Effect).
- React: With the React Compiler on, do not add useMemo/useCallback by hand; follow eslint-plugin-react-hooks.
- React: React 19: ref is a regular prop (no forwardRef); use Actions and useActionState for form submits where the repo does.
- NestJS: Global ValidationPipe with whitelist and forbidNonWhitelisted; every request body is a validated DTO.
- NestJS: Guard every route by default (global guard); mark public routes explicitly.
- NestJS: NestJS 11 uses Express 5 routes: name wildcards (/*splat); declare static routes before :id routes.
- Node.js: Install with npm ci from the committed lockfile; a new dependency needs a reason.
- Node.js: Read config and secrets from environment variables; never log them.
- Node.js: Handle SIGTERM: stop taking work, finish requests, close database connections.
- PostgreSQL: Migrations are written and reviewed, never applied by the agent; index foreign keys used in filters.

## Security checklist (OWASP Top 10:2025)
- A01 Check access on every endpoint and for every record (ownership), not only that the user is logged in.
- A02 Safe defaults: no debug output, stack traces or default credentials in production; CORS allow-list.
- A03 Supply chain: install from the lockfile; add a dependency only with a reason; keep them patched.
- A05 Injection: parameterized queries; never build SQL, shell commands or HTML from user input.
- A07 Authentication: hash passwords (bcrypt/argon2); sessions in httpOnly, secure cookies.
- A09/A10 Log security events without secrets or tokens; on errors fail closed (deny, never allow).
- Next.js: Only NEXT_PUBLIC_ variables reach the browser; never put a secret in one.
- React: No dangerouslySetInnerHTML with user data; check URLs before using them in href/src (no javascript:).
- React: Do not keep auth tokens in localStorage.
- NestJS: helmet, a CORS allow-list and @nestjs/throttler on auth routes; Swagger UI is public unless you protect it.
- Node.js: No eval, new Function or child_process with request data.

## Recipes

### New backend feature module (NestJS)
1. Create `backend/src/<feature>/<feature>.module.ts`, `<feature>.controller.ts` and `<feature>.controller.spec.ts`, following the `health/` folder.
2. Register the module in the `imports` array of `backend/src/app.module.ts`. It is not picked up automatically.
3. Do not import `PrismaModule` in the feature module. It is `@Global()`, so inject `PrismaService` directly.

### Database schema change
1. Edit `backend/prisma/schema.prisma`.
2. Commit the generated SQL in `backend/prisma/migrations/` together with the schema change.

## Golden files
- Backend module: backend/src/health/health.module.ts
- Backend controller: backend/src/health/health.controller.ts
- Backend controller test: backend/src/health/health.controller.spec.ts
- Shared provider: backend/src/prisma/prisma.module.ts

## Conventions
- Backend code lives in `backend/src/<feature>/`, one folder per feature, with the module, controller and spec side by side.
- Specs are colocated as `*.spec.ts`. The e2e tests are in `backend/test/`.
- `backend` and `frontend` are separate npm packages, each with its own `package.json`. Run installs and scripts inside the package you are changing.
- The Next.js version is new (16). Check `frontend/node_modules/next/dist/docs/` before using older Next.js patterns.
<!-- pipeline:conventions:end -->
