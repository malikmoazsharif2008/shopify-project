# Shopify Clone — MERN E-Commerce

Full-stack e-commerce project (React + Express + MongoDB).

## Status: Phase 1 complete — Project Setup

- `client/` — React + Vite + Tailwind frontend, proxies `/api` to the backend
- `server/` — Express backend with a MongoDB connection and a `/api/health` check

Nothing else is wired up yet (no auth, no products, no cart). That comes in later phases.

## How to run

### 1. Server
```
cd server
npm install
cp .env.example .env
# edit .env: set MONGO_URI to your MongoDB connection string
npm run dev
```
You should see `Server running in development mode on port 5000` and a MongoDB connection log.

### 2. Client
```
cd client
npm install
npm run dev
```
Open http://localhost:5173 — you should see "Shopify Clone / Phase 1: Project Setup / Backend status: Server is running".

## How to test Phase 1
- Visit `http://localhost:5000/api/health` directly in the browser — should return JSON with `success: true`.
- Visit `http://localhost:5173` — the "Backend status" line should read "Server is running", confirming the client can reach the server through the Vite proxy.
- Confirm your terminal shows a `MongoDB Connected: ...` log with no errors.
