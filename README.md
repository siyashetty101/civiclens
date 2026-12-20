# CivicLens 

Report and track local civic issues like potholes, broken streetlights and uncollected garbage. AI reads a citizen's plain-text description, fills in the report, and drafts a formal complaint for the municipal office.

**Live app:** https://civiclens-neon-delta.vercel.app/
**Repository:** https://github.com/siyashetty101/civiclens

## The problem

Reporting a civic issue is slow and unclear. People don't know which category it falls under, how urgent it is, or how to word a complaint so authorities take it seriously. CivicLens removes that friction: describe the problem in a sentence, and the app does the rest.

## Features

- **Report issues** with a validated, controlled form
- **AI triage:** Gemini suggests a title, category (Roads, Water, Lighting, Waste, Safety, Other) and priority (High only when there is risk to safety)
- **AI complaint drafting:** a polite 2-3 sentence complaint addressed to the municipal authority, with a copy button
- **Full CRUD:** create, view, update status (Open, In progress, Resolved) and delete issues
- **Persistent storage:** issues are saved in Upstash Redis, so they survive restarts and redeploys
- **Search and filter** by title, area, category or status
- **Live open-issue count** in the navbar
- **Loading, error and retry states** throughout
- **Responsive layout** for desktop and mobile

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 15 (App Router), React 19 |
| Styling | Tailwind CSS 4 (Flexbox and Grid) |
| State | React Hooks (`useState`, `useEffect`) and Context API |
| API | Next.js route handlers (REST), Fetch API |
| Database | Upstash Redis |
| AI | Google Gemini API, called server-side |
| Deployment | Vercel |

## How the course requirements are met

| Requirement | Where |
|---|---|
| Component architecture, props, reusable components | `components/Navbar.js`, `components/IssueCard.js` |
| Routing and navigation | `app/page.js` (`/`), `app/report/page.js` (`/report`) |
| Conditional and list rendering | `app/page.js`, `components/IssueCard.js` |
| Context API (`createContext`, Provider, `useContext`) | `context/IssuesContext.js` |
| Controlled forms and validation | `app/report/page.js` |
| REST API and CRUD | `app/api/issues/route.js`, `app/api/issues/[id]/route.js` |
| Loading and error handling | `context/IssuesContext.js`, `app/page.js` |
| AI integration | `app/api/ai/analyze/route.js` |

## Project structure

```
app/
  api/
    issues/            GET, POST
    issues/[id]/       PATCH, DELETE
    ai/analyze/        Gemini triage endpoint
  report/page.js       Report form with AI assist
  page.js              Issue list, search, filter
  layout.js            Fonts, navbar, context provider
components/            Navbar, IssueCard
context/               IssuesContext (shared state and API actions)
lib/store.js           Data layer (Upstash Redis, with in-memory fallback)
```

## Run locally

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/siyashetty101/civiclens.git
   cd civiclens
   npm install
   ```
2. Get a free API key from https://aistudio.google.com
3. Copy `.env.example` to `.env.local` and set:
   ```
   GEMINI_API_KEY=your_key_here
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

Without Redis variables, the app stores issues in memory while running locally. To use the real database locally, also add your Upstash `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`) to `.env.local`.

## Environment variables

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key for the AI feature |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis connection (added automatically by Vercel) |

## Deployment

Deployed on Vercel.

1. Import the GitHub repo into Vercel.
2. Add `GEMINI_API_KEY` as an environment variable.
3. In the project's **Storage** tab, create an Upstash Redis database and connect it to the project.
4. Deploy. Changes pushed to `main` redeploy automatically.

## Design decisions

- **The API key stays on the server.** The browser calls `/api/ai/analyze`, and only that route talks to Gemini.
- **The AI has a specific job** (classify, prioritise, draft) rather than being a general chatbot.
- **Model fallback:** the AI route tries several Gemini models in order, so a retired or unavailable model doesn't break the feature.
- **Users stay in control.** AI fills the form but never submits it, so the user reviews everything first.
- **A shared database instead of server memory.** Vercel runs the API on many separate servers, so in-memory data caused created cards to be missing on delete and update. Redis gives every server the same data.

## Known limitations

- No user login, so anyone can change or delete any issue.
- No image upload or map view yet.

## Future improvements

- User accounts and permissions
- Photo upload with AI image analysis
- Map view of reported issues
- Upvoting and status notifications for reporters
