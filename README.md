# Finno Neo AI

**An AI-guided, production-grade fintech cockpit built on the MERN stack.** Track spending, analyze trends, invest, save, and split with friends—powered by rule-based AI insights for zero-latency intelligence.

## ✨ Why Finno Neo AI?
- **Full-stack & modular:** React + Vite + Tailwind frontend, Express + MongoDB backend, clean MVC separation.
- **Instant AI assist:** Rule-based categorization and insights without external model latency or cost.
- **Multi-role ready:** Student, employee, and personal flows with tailored dashboards.
- **Finance suite:** Expenses, analytics, investments, savings goals, and social splits in one place.

## 🧭 Architecture
```
finno-neo-ai/
├── client/   # React, Vite, Tailwind, React Router, Axios, Zustand
└── server/   # Express, Mongoose, JWT auth, rule-based AI helpers
```

### Frontend highlights
- **UI shell:** Navbar + Sidebar + Dashboard layout with glassmorphism skin.
- **Reusables:** Card, Chart (Recharts), ExpenseForm, hooks for auth.
- **DX:** Code-splitting via `React.lazy`, Axios interceptor, persisted auth with Zustand.

### Backend highlights
- **Auth:** JWT + bcrypt, role field (`student | employee | personal`).
- **Finance APIs:** Expenses CRUD + insights, analytics aggregation, investments, savings, social splits.
- **AI layer:** Deterministic keyword-based categorizer + insight generator; easy to swap for LLM later.

## 🚀 Quickstart
Prereqs: Node 18+, MongoDB (local or Atlas).

```bash
# Backend
cd server
cp .env.example .env   # set MONGO_URI, JWT_SECRET, CLIENT_URL
npm install
npm run dev

# Frontend (new terminal)
cd client
cp .env.example .env   # set VITE_API_URL (default http://localhost:5000/api)
npm install
npm run dev
```
- API: http://localhost:5000
- Web: http://localhost:5173

## 🔌 Key API routes
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Expenses: `POST/GET/PUT/DELETE /api/expenses`, insights at `/api/expenses/insights`
- Analytics: `GET /api/analytics`
- AI: `POST /api/ai/categorize`, `GET /api/ai/insights`
- Investments: `POST/GET/PUT/DELETE /api/investments`
- Savings: `POST/GET/PUT/DELETE /api/savings`
- Social Splits: `POST/GET/PUT/DELETE /api/splits`

### Sample cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ava","email":"ava@example.com","password":"secret","role":"employee"}'

# Add expense (requires Bearer token)
curl -X POST http://localhost:5000/api/expenses \
  -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" \
  -d '{"title":"Uber to airport","amount":42,"date":"2026-04-10","notes":"client visit"}'
```

## 🛡️ Production checklist
- Use Atlas/managed Mongo; set strong `JWT_SECRET`.
- Set `CLIENT_URL` for CORS; serve client via CDN, API behind HTTPS + WAF.
- Add request validation (zod/joi), rate limiting, logging to SIEM.
- CI/CD: lint/tests, build client, deploy API (Render/Fly/Heroku/Vercel serverless).

## 🧭 Roadmap
- LLM-based advisor fallback with cost guardrails.
- Budget envelopes & alerts.
- Plaid/open banking integrations.
- Webhooks for receipt ingestion.

## 🧑‍💻 Maintainer
Built for rapid fintech prototyping—fork it, extend it, and ship.
