# Device API (Cadastro Dispositivo)

Brief: a small REST API to register devices (name + MAC), list them and toggle status. Built with Node.js, Express and Sequelize.

## Quick start

- Install dependencies:

```powershell
npm install
```

- Run in development:

```powershell
npm run dev
```

- Run tests (uses in-memory SQLite):

```powershell
set NODE_ENV=test
npm test -- --detectOpenHandles
```

## Environment

Create a `.env` (for development) with the following variables for MySQL:

- `DB_NAME` - database name
- `DB_USER` - database user
- `DB_PASS` - database password
- `DB_HOST` - host (e.g. localhost)
- `DB_PORT` - port (e.g. 3306)
- `PORT` - server port (optional)

When `NODE_ENV=test` the test run uses an in-memory SQLite DB (no environment variables required).

## Architecture & Files (annotated)

All paths are relative to `src/`.

- `package.json` — project metadata, scripts and dependencies. Key scripts:
  - `dev`: start with `nodemon src/server.js`.
  - `test`: runs `jest` with experimental vm modules.

- `app.js` — Express app setup (middleware + routes).
  - `helmet()` adds secure headers.
  - `express.json()` parses JSON bodies.
  - rate limiter: limits requests per IP.
  - `morgan('dev')` logging.
  - `cors()` configured with allowed origin for frontend.
  - mounts `deviceRoutes` at `/api/devices` and attaches `errorHandler` middleware.

- `server.js` — application entry when running the server.
  - wraps `app` with an `http` server.
  - initializes WebSocket (`setupWebsocket(server)`).
  - connects to DB (`sequelize.authenticate()` + `sync()`), then `server.listen(PORT)`.

- `database.js` — Sequelize instance creation.
  - If `NODE_ENV === 'test'` uses `sqlite::memory:` (in-memory SQLite) to avoid external DB during tests.
  - Otherwise uses MySQL configuration from `.env`.

- `websocket.js` — Socket.IO helper.
  - Exposes `setupWebsocket(server)` to initialize `io` on the real HTTP server.
  - `emitEvent(event, data)` sends events only when `io` is initialized.
  - `getIO()` returns a safe object when `io` is not initialized (prevents throws during tests).

- `models/device.model.js` — defines `Device` Sequelize model
  - Fields: `id`, `name`, `mac`, `status` (enum `ATIVO`/`INATIVO`).
  - Table name `devices`, `created_at` timestamp.

- `services/devices.service.js` — business logic (thin layer over model).
  - `createDevice(data)`: validates required fields, sanitizes MAC, checks duplicates, creates device.
  - `listDevices()`: returns all devices.
  - `toggleStatus(id)`: inverts `status`, saves model, emits `device:status` event via `emitEvent`.

- `controllers/devices.controller.js` — HTTP handlers.
  - `create(req,res)`: calls `createDevice`, emits `device:created` via `getIO()`, returns 201 or 400.
  - `list(req,res)`: returns devices list.
  - `updateStatus(req,res)`: calls `toggleStatus` and emits status update.

- `routes/devices.routes.js` — Express routes for devices.
  - `POST /` => `controller.create` with validations: `name` and `mac` required.
  - `GET /` => `controller.list`.
  - `PATCH /:id/status` => `controller.updateStatus` with `param('id').isInt()`.

- `middlewares/validate.js` — express-validator result handling. Returns 400 with errors if validation fails.

- `middlewares/errorHandler.js` — generic error handler that logs and returns 500.

- `utils/sanitize.js` — small sanitizers using `xss`:
  - `sanitizeString(str)` trims and sanitizes input.
  - `sanitizeMac(mac)` normalizes MAC (removes spaces, uppercase).

- `tests/` — Jest tests
  - `tests/unit/device.unit.test.js` — unit tests that mock the `Device` model methods and test `createDevice` behavior.
  - `tests/integration/device.integration.test.js` — integration tests using `supertest` against the `app` and an in-memory SQLite DB when `NODE_ENV=test`.

## API Endpoints

- POST `/api/devices`
  - Body: `{ name: string, mac: string }`
  - Success: 201 with device object `{ id, name, mac, status, created_at }`.

- GET `/api/devices`
  - Success: 200 with array of devices.

- PATCH `/api/devices/:id/status`
  - Toggles status; success: 200 with updated device.

## Testing notes

- Tests use an in-memory SQLite database (when `NODE_ENV=test`). This avoids requiring a running MySQL instance.
- If you change the DB model, run migrations or update sync logic accordingly.

## Troubleshooting

- `SequelizeConnectionRefusedError` during tests: ensure you set `NODE_ENV=test` before running tests; the project uses an in-memory SQLite for tests.
- `Please install sqlite3 package manually`: run `npm install` (sqlite3 added in package.json).
- `Requested module does not provide an export named 'X'`: check exports in the target file (common issues in ESM: default vs named exports).
- Tests failing with `emit is not a function` or `io is undefined`: ensure `getIO()` is used inside handlers (the repo already uses safe `getIO()` to avoid this during tests).

## Contribution & next steps

- Add migrations instead of `sequelize.sync()` for production grade deployments.
- Add auth, pagination, and better error handling for APIs.

---

If you want, I can expand the README with: full line-by-line annotated source, sequence diagrams for request flows, or a short swagger/openapi spec for the endpoints. Which of these would you like next?
