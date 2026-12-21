# EduPath Frontend

Responsive React + TypeScript + Vite + Tailwind CSS frontend for the EduPath university opportunity discovery platform.

## Run locally
1. Install Node.js (18+).
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite.

## Build
`npm run build`

## Included screens
- Landing page
- Login and registration
- Student profile setup
- Interest assessment
- Student dashboard
- Opportunity catalogue with search and category filters
- Opportunity detail / career guidance
- Skill-gap analysis
- Application tracker

## Demo mode and backend integration
The UI uses local demo data and local component state so it can be presented before the backend is ready.

Set `VITE_API_BASE_URL` in `.env` to your backend API base URL. API helpers are in `src/lib/api.ts`. Replace demo calls in the pages with the relevant `api.get`, `api.post`, etc. calls when endpoints are ready.

Suggested endpoint contract:
- `POST /auth/register`
- `POST /auth/login`
- `GET /students/me`
- `PUT /students/me`
- `GET /opportunities`
- `GET /opportunities/:id`
- `GET /recommendations`
- `GET /applications`
- `POST /applications`
- `PATCH /applications/:id`

## Project structure
- `src/components` reusable layout and UI components
- `src/pages` route-level screens
- `src/data` mock opportunities and sample student data
- `src/lib/api.ts` backend API client placeholder
- `src/App.tsx` routes and app shell
