# CivicLens
Citizens report local civic issues (potholes, streetlights, waste). Gemini triages each report and drafts a formal complaint.

**Stack:** Next.js 15 (App Router), React 19, Tailwind CSS 4, Context API, REST route handlers, Google Gemini.

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and add a free key from https://aistudio.google.com
3. `npm run dev` then open http://localhost:3000

## Where each requirement lives
- Context: `context/IssuesContext.js` (createContext, Provider, useContext)
- CRUD + fetch + loading/error: `context/IssuesContext.js`, `app/api/issues/**`
- Controlled form + validation: `app/report/page.js`
- AI feature (categorise, prioritise, draft complaint): `app/api/ai/analyze/route.js`
- Reusable components, routing, conditional/list rendering: `components/`, `app/`

## Deploy
Push to GitHub, import into Vercel, set `GEMINI_API_KEY`. Note: the in-memory store resets on redeploy; use a hosted DB for persistence.
