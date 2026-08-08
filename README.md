# Release Health Monitor with Sentry Integration

A full-stack CRUD application (React SPA frontend + Node.js/Express REST API backend) integrated with Sentry for real-time error tracking, release health monitoring, crash-free session tracking, automated source map de-obfuscation, and alert rules.

---

## Setup and Running Instructions

### 1. Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **Sentry Account**: Free developer account at [sentry.io](https://sentry.io/)

### 2. Installation
Install dependencies for both backend and frontend services:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Configuration

Create `.env` files in both the `backend/` and `frontend/` directories:

**Backend (`backend/.env`):**
```env
PORT=5000
SENTRY_DSN=https://<YOUR_BACKEND_PUBLIC_DSN>@o0.ingest.sentry.io/0
SENTRY_RELEASE=release-health-monitor@1.0.0
NODE_ENV=development
```

**Frontend (`frontend/.env`):**
```env
VITE_SENTRY_DSN=https://<YOUR_FRONTEND_PUBLIC_DSN>@o0.ingest.sentry.io/0
VITE_SENTRY_RELEASE=release-health-monitor@1.0.0
VITE_API_URL=http://localhost:5000
```

### 4. Running the Application

In separate terminal windows, start the backend server and frontend client:

```bash
# Terminal 1: Start Backend API (Port 5000)
cd backend
npm run dev

# Terminal 2: Start Frontend SPA (Port 3000)
cd frontend
npm run dev
```

Open your browser at `http://localhost:3000` to access the application.

---

## Triggering Simulated Errors

The application includes an interactive **Sentry Error Simulator Panel** on the UI to test release health tracking across SemVer releases (`v1.0.0`, `v1.1.0`, `v1.1.1`).

### Release v1.0.0 (Unhandled Errors Baseline)
1. Set `VITE_SENTRY_RELEASE=release-health-monitor@1.0.0` and `SENTRY_RELEASE=release-health-monitor@1.0.0`.
2. **Frontend Unhandled Exception**: Click the red button **"Trigger Frontend Unhandled Exception"**. This causes an uncaught `throw new Error('Intentional Unhandled Exception in Frontend (Release v1.0.0)!')`.
3. **Backend Async Rejection**: Click the orange button **"Trigger Backend Async Rejection"**. This calls `GET /api/error/unhandled-rejection` which triggers an unhandled Promise rejection.
4. Verify both issues appear under release `release-health-monitor@1.0.0` in Sentry.

### Release v1.1.0 (Handled Errors)
1. Update environment release variables to `release-health-monitor@1.1.0`.
2. **Frontend Handled Error**: Click **"Trigger Frontend Handled Error"**. This catches an error and manually reports it using `Sentry.captureException(err)`.
3. Verify the handled error issue is tagged with release `v1.1.0`.

### Release v1.1.1 (Bug Fix & Crash-Free Metric Improvement)
1. Update environment release variables to `release-health-monitor@1.1.1`.
2. Perform normal CRUD operations (Create, Edit, Delete items) to generate clean user sessions without triggering errors.
3. Observe the noticeable improvement in **Crash Free Session Rate** on the Sentry Releases dashboard comparing `v1.1.0` vs `v1.1.1`.

---

## Sentry CLI Source Map Automation

To build production assets and upload source maps automatically to Sentry using `sentry-cli`:

```bash
# Set Sentry CLI Auth Token and Project configuration
export SENTRY_AUTH_TOKEN=your_auth_token
export SENTRY_ORG=your_org_slug
export SENTRY_PROJECT=your_project_slug

# Build frontend and upload source maps
cd frontend
npm run build

# Run automated Sentry CLI release script
npm run sentry:release:v1.0.0
```

---

## API Endpoints Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/items` | Fetches all items |
| `GET` | `/api/items/:id` | Fetches a single item by ID |
| `POST` | `/api/items` | Creates a new item |
| `PUT` | `/api/items/:id` | Updates an item by ID |
| `DELETE` | `/api/items/:id` | Deletes an item by ID |
| `GET` | `/api/error/unhandled-rejection` | Triggers backend unhandled async rejection |
| `GET` | `/api/error/handled` | Triggers backend handled exception |
