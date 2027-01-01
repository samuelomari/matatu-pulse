# MatatuPulse

A commuter-focused directory for exploring Kenyan public transport routes, stages, indicative fare information and community-submitted updates.

## Stack
- React + JavaScript + Vite
- Node.js + Express REST API
- PostgreSQL
- JWT authentication and bcrypt password hashing

## Local setup
1. Copy `backend/.env.example` to `backend/.env` and set a strong `JWT_SECRET`.
2. Start PostgreSQL with `docker compose up -d db`.
3. In `backend`, run `npm install`, then `npm run db:init`, then `npm run dev`.
4. In `frontend`, run `npm install` and `npm run dev`.

Seed route and fare entries are illustrative only, not official or live. Confirm route details and fares locally. Community updates are unverified until reviewed. Only submit updates when safely stopped; never use the app while driving.