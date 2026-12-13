# NearHome frontend

Local services booking platform: customers, service providers and administrators.

## Setup

Requires the Node version in `.nvmrc`.

```bash
npm install
cp .env.example .env
npm run dev
```

Start the API in `near-home-be` first (`xx run`). Its seed users are in
`database/seed-data.sql`, one for each role.

## Structure

- `src/app/(group)/page-name/`: pages and the layout of each panel
- `src/panels/`: sidebar navigation for each panel
- `src/components/`: the shared shell (layout, navbar, sidebar) and UI
- `src/services/`: one file per API request
- `src/routes/`: routes and role guards
