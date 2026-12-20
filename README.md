# CivicLens 

Report and track local civic issues like potholes, broken streetlights and uncollected garbage. AI reads a citizen's plain-text description, fills in the report, and drafts a formal complaint for the municipal office.

**Live app:** (https://civiclens-neon-delta.vercel.app/)
**Repository:** https://github.com/siyashetty101/civiclens

## The problem

Reporting a civic issue is slow and unclear. People don't know which category it falls under, how urgent it is, or how to word a complaint so authorities take it seriously. CivicLens removes that friction: describe the problem in a sentence, and the app does the rest.

## Features

- **Report issues** with a validated, controlled form
- **AI triage:** Gemini suggests a title, category (Roads, Water, Lighting, Waste, Safety, Other) and priority (High only when there is risk to safety)
- **AI complaint drafting:** a polite 2-3 sentence complaint addressed to the municipal authority, with a copy button
- **Full CRUD:** create, view, update status (Open, In progress, Resolved) and delete issues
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
| API | Next.js route handlers (REST), Fetch
