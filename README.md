# MatatuPulse

> Public transport information for everyday journeys. Explore route entries, view indicative fare ranges and share commuter observations to help improve the information available to other passengers.

![Status](https://img.shields.io/badge/status-development-orange)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20JavaScript-61DAFB)
![Backend](https://img.shields.io/badge/backend-Node.js%20%2B%20Express-339933)
![Database](https://img.shields.io/badge/database-PostgreSQL-4169E1)

MatatuPulse is an independent commuter-information project focused initially on Kenyan public transport. Route and fare data currently seeded in the database are illustrative sample data, not official, live or guaranteed information.

## Contents
- Project overview
- Screenshots
- Features and current functionality
- Information quality
- Architecture
- Database model
- Technology stack
- Local installation
- Environment variables
- API reference
- Android application
- Safety, privacy and trust
- Known limitations
- Roadmap

## Project overview

Passengers need accessible information about routes, stages, fares and changing travel conditions. MatatuPulse is being developed as a shared directory and community observation tool.

The project aims to make it easier to:
- Browse route entries by origin and destination.
- See the stages associated with a route when stage data exists.
- Review an indicative fare range together with its source and verification date.
- Search the route directory.
- Read recent commuter-submitted observations.
- Submit a route-related observation after signing in.

MatatuPulse does not currently provide live vehicle tracking, real-time traffic feeds, official fare quotations or guaranteed journey times.

## Screenshots

**Genuine runtime screenshots are not yet committed.** The app has not yet been launched in a verified browser or Android emulator in this workflow. No mockup is presented as a real screenshot.

| Screen | Status |
|---|---|
| Route directory dashboard | Pending first runtime capture |
| Search results | Pending first runtime capture |
| Route card with stages and fare source | Pending first runtime capture |
| Recent commuter updates | Pending first runtime capture |
| Sign-in and registration | Pending first runtime capture |
| Submit a commuter update | Pending first runtime capture |
| Android app on a test device | Pending Android build |

See [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md). Add genuine screenshots to docs/screenshots/ after launching the app, then replace the pending labels with relative image links. Do not include real passenger details or private location data.

## Features and current functionality

### Route directory
- Loads route entries from the API.
- Displays origin and destination.
- Shows the route description.
- Displays the indicative fare minimum and maximum in Kenyan shillings when supplied.
- Shows fare source and whether a verification date is available.
- Displays associated stages in sequence when stage records exist.
- Shows an empty state when no matching routes are found.

### Route search
The search field matches text against route origin, destination and route name. It filters route entries already loaded by the frontend. It is not a live map or an external journey-planning service.

### Fare transparency
Each route card displays the available fare range and its source. The database stores indicative_fare_min, indicative_fare_max, fare_source and fare_verified_at.

Seeded route records are explicitly labelled illustrative and unverified. A displayed amount must not be treated as a confirmed fare. Fares may vary by time, operator, traffic, route changes and other local conditions.

### Stages
Routes can have multiple stage records, each linked to a route and carrying a sequence number and optional area. The API returns stages ordered by sequence number. The frontend displays stage names when available.

### Recent commuter updates
The dashboard loads recent community observations. Each update can show:
- Related route
- Update type
- Message
- Area, if provided
- Verification status

Supported update types:
- GENERAL
- DELAY
- FARE_CHANGE
- ROUTE_CHANGE

Updates are user-submitted and default to PENDING_REVIEW. They are not automatically verified facts.

### Commuter accounts
- Users can register with name, email and password.
- API validation requires a password of at least eight characters.
- Passwords are hashed using bcrypt.
- Sign-in returns a JWT with a 12-hour expiry.
- The frontend stores the session token and user details in local storage.
- Sign-out clears the local session.

### Submit an update
An authenticated commuter can select a route, choose an update type, provide an observation and optionally add an area. The API limits the message to 500 characters and creates the record with pending-review status.

The interface reminds users to submit updates only when safely stopped and never while driving.

### API safety controls
- Helmet security headers
- Configurable CORS origins
- JSON request body size limit
- Express rate limiting
- JWT authentication middleware for protected update submission
- Parameterised SQL queries

## Information quality

| Data | Current meaning |
|---|---|
| Seeded routes | Illustrative examples used to demonstrate the directory |
| Seeded fares | Illustrative ranges; not verified or official |
| Fare source | Text field describing where a value came from |
| Fare verified date | Optional date; absence means no current verification date is recorded |
| Commuter updates | Community-submitted observations |
| Pending review | Not yet confirmed by a moderator |

Before using route or fare information to plan a journey, confirm it with a current local source or the transport operator.

## Architecture

The React and JavaScript frontend communicates with a Node.js and Express REST API using JSON. The API authenticates users with JWTs and stores data in PostgreSQL. The database stores users, routes, stages and commuter updates.

## Database model

| Entity | Purpose |
|---|---|
| users | Commuter accounts and role field |
| routes | Route names, origin, destination, description and indicative fare metadata |
| stages | Ordered stage entries belonging to a route |
| commuter_updates | Observations submitted by users for a route |

Relationships:
- One route can contain many stages.
- One route can receive many commuter updates.
- One user can submit many commuter updates.

The authoritative schema and illustrative seed records are in [backend/sql/schema.sql](backend/sql/schema.sql).

## Repository structure

- backend/sql/schema.sql — tables and illustrative seed routes
- backend/src/config/ — PostgreSQL connection and schema setup
- backend/src/controllers/ — authentication and transport logic
- backend/src/middleware/ — JWT authentication
- backend/src/routes/ — REST API routes
- frontend/src/components/ — route cards and commuter update form
- frontend/src/services/ — API client
- frontend/src/App.jsx — main React application
- docs/ — data quality, deployment and screenshot documentation
- android/ — Android build guidance

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, JavaScript, Vite |
| Styling | CSS |
| API | Node.js, Express |
| Database | PostgreSQL 16 |
| Authentication | JWT, bcryptjs |
| API protection | Helmet, CORS, express-rate-limit |
| Android packaging | Capacitor 7; native project still to be generated |
| Local database | Docker Compose |

This repository uses JavaScript and JSX, not TypeScript.

## Local installation

### Requirements
- Node.js 20 or newer and npm
- Docker Engine with Docker Compose, or a local PostgreSQL 16 instance
- Git

### 1. Clone
    git clone https://github.com/samuelomari/matatu-pulse.git
    cd matatu-pulse

### 2. Configure backend
    cd backend
    cp .env.example .env
    npm install

Edit backend/.env and set a unique, long random JWT_SECRET. The example database URL should point to the MatatuPulse PostgreSQL database.

### 3. Start PostgreSQL and initialise schema

From the repository root:
    docker compose up -d db

Then from backend/:
    npm run db:init
    npm run dev

The API listens on port 5001 by default. Health check: GET http://localhost:5001/api/health

### 4. Start frontend

In another terminal:
    cd frontend
    cp .env.example .env
    npm install
    npm run dev

Vite normally serves the frontend at http://localhost:5173.

### 5. Production build check
    cd frontend
    npm run build
    npm run preview

A phone or emulator cannot use its own localhost address to reach the development computer's API. Use a reachable development-network address or deployed HTTPS API and set VITE_API_URL accordingly.

## Environment variables

### Backend: backend/.env

| Variable | Purpose | Local example |
|---|---|---|
| PORT | API listening port | 5001 |
| DATABASE_URL | PostgreSQL connection string | postgres://postgres:postgres@localhost:5433/matatu_pulse |
| JWT_SECRET | Secret used to sign JWTs | Unique, long random value |
| CLIENT_ORIGIN | Allowed frontend origin(s), comma-separated | http://localhost:5173 |

### Frontend: frontend/.env

| Variable | Purpose | Local example |
|---|---|---|
| VITE_API_URL | API base URL | http://localhost:5001/api |

Never commit real secrets, production credentials or personal data.

## API reference

Base path: /api

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /health | Public | API health check |
| POST | /auth/register | Public | Create commuter account |
| POST | /auth/login | Public | Sign in and receive JWT |
| GET | /transport/routes | Public | List routes with ordered stages |
| GET | /transport/updates | Public | List recent commuter updates |
| POST | /transport/updates | Authenticated | Submit commuter update |

Authenticated requests use an Authorization: Bearer YOUR_JWT header.

Example update body:
    {
      "route_id": 1,
      "update_type": "DELAY",
      "message": "Traffic is moving slowly near the named stage.",
      "area": "Public area name"
    }

## Android application

The frontend includes Capacitor dependencies and a JavaScript configuration. The native Android project has not yet been generated or validated.

See [android/README.md](android/README.md). Before testing on a device:
1. Configure a reachable HTTPS API.
2. Set VITE_API_URL to the deployed API URL.
3. Build the frontend and run the Capacitor Android setup and sync commands.
4. Test route loading, search, registration, login, update submission and empty/error states.
5. Confirm fare disclaimers remain visible and readable on small screens.

## Safety, privacy and trust
- Never interact with the app while driving or operating a vehicle.
- Submit observations only when safely stopped.
- Do not include personal phone numbers, private addresses or identifying details about other passengers.
- Do not treat community observations as verified facts.
- Do not rely on illustrative fare data as a confirmed price.
- Use HTTPS for deployed API traffic.
- Moderate misleading, abusive or personally identifying submissions before public expansion.
- MatatuPulse is an independent project, not an official transport authority service.

## Known limitations

This is an active development project, not a production-certified travel information service.
- Route and fare seed data are illustrative and must be replaced with sourced, maintained data before public use.
- No live GPS tracking, live traffic feed, journey-time prediction or turn-by-turn navigation exists.
- Current search filters the loaded route list in the browser.
- Commuter updates default to pending review, but a moderator review dashboard and moderation API are not yet implemented.
- There is no fare-history or route-change audit log.
- No production backend hosting or production database is configured.
- No automated test suite or end-to-end test evidence is currently included.
- No verified Android APK/AAB has been built.

## Roadmap
- [ ] Establish reliable route and stage data sources.
- [ ] Add a fare verification workflow and timestamped fare history.
- [ ] Build moderator tools to review, approve or reject commuter updates.
- [ ] Add abuse-report and correction workflows.
- [ ] Add tests for route listing, stage ordering, authentication and update submission.
- [ ] Add route detail pages and route comparison.
- [ ] Consider map support only after reliable geospatial data is available.
- [ ] Deploy the API and database with backups, monitoring and HTTPS.
- [ ] Generate and test the Capacitor Android project.
- [ ] Capture genuine desktop and Android screenshots.
- [ ] Complete accessibility, privacy and security review before public release.

## Contributing
1. Fork the repository and create a focused feature branch.
2. Keep changes in JavaScript/JSX unless a documented platform requirement makes another language necessary.
3. Add or update tests when changing API behaviour.
4. Do not submit invented route/fare claims as verified data.
5. Never commit credentials or personal passenger details.
6. Open a pull request describing the change and how it was tested.

## Maintainer
Samuel Omari — [@samuelomari](https://github.com/samuelomari)

---
Project status: Development. Current functionality is described from repository source; planned features are not yet implemented.
