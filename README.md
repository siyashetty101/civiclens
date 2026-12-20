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
| Loading
