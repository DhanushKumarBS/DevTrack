# DevTrack — Cloud Incident and Issue Management

DevTrack is a MERN application for recording, prioritizing, searching and resolving infrastructure incidents. Each registered user has a private incident register. This is a manually maintained incident tracker, not a live monitoring service.

## Features

- Registration, login, logout; password hashing and two-hour JWT sessions.
- Create, read, edit and delete incidents; priority, status and category.
- Server-side search and filtering; owner-scoped database access.
- Dashboard counts, priority bars and resolution progress.
- Input validation, structured API errors, authentication rate limiting and responsive UI.

## Stack and architecture

React + Vite + CSS + Axios → Express/Node REST API → Mongoose → MongoDB. The API verifies JWTs, validates input and scopes each incident query to the authenticated user. The server stores password hashes, never plaintext passwords. The production server also serves the compiled React app from `client/dist`, so one deployment is sufficient.

```mermaid
flowchart TD
    U[Browser / React] -->|REST JSON / JWT| A[Express routes]
    A --> M[Authentication and validation]
    M --> C[Controllers]
    C --> D[Mongoose models / MongoDB]
```

## Prerequisites

Node.js 22.12+ or compatible newer LTS, npm, MongoDB Atlas or a local MongoDB server, Git, VS Code and the Code0 extension for this assessment.

## Local setup

```bash
npm run setup
cp server/.env.example server/.env
openssl rand -hex 32
```

Copy the generated secret into `server/.env` as `JWT_SECRET`, and set `MONGODB_URI` to your own local or Atlas connection string. Do not commit `.env`. For Atlas, create a database user, allow your current IP and use the Drivers connection string with the `devtrack` database name.

Terminal 1 (from project root):

```bash
npm run dev --prefix server
```

Terminal 2 (from project root):

```bash
npm run dev --prefix client
```

Open http://localhost:5173 and register. Check http://localhost:5000/api/health for database connectivity. Vite proxies `/api` to port 5000 during development.

## API reference

All incident endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Database health |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/incidents` | List; optional `search`, `priority`, `status`, `category` |
| POST | `/api/incidents` | Create |
| GET | `/api/incidents/:id` | Read one |
| PATCH | `/api/incidents/:id` | Update fields |
| DELETE | `/api/incidents/:id` | Delete |
| GET | `/api/incidents/stats` | Dashboard counts |

Example incident JSON:

```json
{"title":"Database outage","description":"Database connection timed out after deployment.","priority":"Critical","status":"Open","category":"Database"}
```

## Testing

```bash
npm test
```

This runs validation and basic API tests. For database integration testing, use an isolated local MongoDB instance or dedicated test cluster with permission to create and drop disposable databases:

```bash
TEST_MONGODB_URI='mongodb://127.0.0.1:27017' npm test
```

The integration test is skipped without `TEST_MONGODB_URI`. It generates a unique test database and drops only that database afterward. Never use production credentials. Complete [manual testing](docs/TEST_REPORT.md) and record actual results.

## Production build and deployment

```bash
npm run build
npm start
```

Visit http://localhost:5000. On Render, create a Node Web Service from the public GitHub repository, root directory blank, build command `npm run setup && npm run build`, start command `npm start`, health check `/api/health`. Set `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `TRUST_PROXY=1` (when behind Render's single trusted proxy; verify against hosting configuration). Set `CLIENT_URL` to your actual HTTPS service URL. Configure Atlas network access for the service's documented outbound IPs. Render assigns `PORT` automatically. Do not paste credentials into the repository.

## Screenshots and demo

<!-- Replace this placeholder with real screenshots and the actual demo URL before submission. -->
Add screenshots of registration, populated dashboard, create/edit workflow, filtered results and test output to `screenshots/`. Link them here with Markdown image syntax, e.g. `![Dashboard](screenshots/dashboard.png)`.

Demo URL: **To be added after successful deployment.**

## AI development experience (Code0)

**Complete this section only after personally using Code0.** The starter was prepared with ChatGPT assistance. It does not constitute evidence of Code0 usage. Follow the [Code0 activity log](docs/CODE0_USAGE.md), record 3–5 actual activities, independently verify the changes, and summarize those results here before submission. Disclose tool use accurately.

## Known limitations

- No shared team workspaces, role management, automatic monitoring or notifications.
- No password reset, email verification, token revocation or refresh tokens. JWTs are kept in browser session storage and cleared on logout; a previously issued token remains valid until expiration. An HttpOnly cookie design with CSRF protection would be a production enhancement.
- Search uses escaped case-insensitive regex; incident listing is not paginated. Suitable for a small assessment application, not large-scale workloads.
- Rate limiting uses in-memory storage; multi-instance deployment needs a shared limiter.
- Full browser, database and deployment testing must be completed by the developer before submission.
