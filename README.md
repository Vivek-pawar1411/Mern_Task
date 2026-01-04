# Multi-User Lead Validation System

Full-stack MERN app for managing sources and validating leads via a public API secured by per-source API keys.

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Nodemailer
- Frontend: React (Vite), Axios, React Router
- API testing: Postman collection included

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally or remote URI
- SMTP credentials (or use a dev SMTP service)

### Backend
```bash
cd backend
cp .env.example .env    # fill in values
npm install
npm run dev             # starts on PORT (default 5000)
# tests
npm test
```

### Frontend
```bash
cd frontend
cp .env.example .env    # set VITE_API_BASE_URL to backend URL
npm install
npm run dev             # starts on 5173
# tests
npm test
```

## Environment Variables

Backend `.env`:
- PORT
- MONGO_URI
- JWT_SECRET
- CLIENT_URL (frontend URL for email links)
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM

Frontend `.env`:
- VITE_API_BASE_URL

## API Overview

- `POST /api/auth/signup` — create account (isVerified=false, sends email)
- `POST /api/auth/verify-email` — body `{ token, email }`
- `POST /api/auth/login` — returns JWT
- `POST /api/sources` — create source (protected)
- `GET /api/sources` — list user sources (protected)
- `GET /api/leads?sourceId=` — list leads, optional filter (protected)
- `POST /api/public/validate-lead` — public; headers: `x-api-key`; body `{ sourceId, email, phone }`

## Public Lead Validation
- Validate x-api-key and sourceId ownership
- Basic email/phone format checks
- Stores lead with status `valid` or `invalid`

## Running Independently
- Backend and frontend run as separate processes (no coupling beyond HTTP).
- Update `VITE_API_BASE_URL` to point at the backend host/port.

## Postman
Import `postman/Multi-User-Lead-Validation.postman_collection.json`, set `baseUrl`, then run Signup ? Verify Email ? Login ? Create Source ? Public Validate Lead.

## Sample Public Request (curl)
```bash
curl -X POST http://localhost:5000/api/public/validate-lead \
  -H "Content-Type: application/json" \
  -H "x-api-key: <api_key>" \
  -d '{"sourceId":"<source_id>","email":"lead@example.com","phone":"+15551234567"}'
```

## Notes
- Passwords are hashed with bcrypt.
- Email verification required before login.
- Per-source API keys are generated on source creation.
