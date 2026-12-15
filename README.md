# NearHome frontend

Local services booking platform: customers, service providers and administrators.

## Setup

Requires the Node version in `.nvmrc`.

```bash
npm install
cp .env.example .env
npm run dev
```

Start the API first, following the readme in
[near-home-be](https://github.com/TugberkAta/near-home-be). Its sample accounts
are in that repository's `db/seed.sql`, one or more for each role.

## Structure

- `src/app/(group)/page-name/`: pages and the layout of each panel
- `src/panels/`: sidebar navigation for each panel
- `src/components/`: the shared shell (layout, navbar, sidebar) and UI
- `src/services/`: one file per API request
- `src/routes/`: routes and role guards
