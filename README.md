# Mini SaaS Template Store

Full-stack app with registration/login, templates listing, and user favorites.

## Tech stack

- Frontend: React (Vite), Tailwind CSS, React Router, Axios
- Backend: Node.js, Express, SQLite, Knex, JWT, bcrypt, Zod

## Project structure

- `client/` - React frontend
- `server/` - Express API + SQLite DB

## How to run (local)

### 1) Backend

```bash
cd server
npm install

# create fresh DB + seed templates
npm run reset
npm run migrate
npm run seed

npm run dev
```

Backend starts on `http://localhost:4000`.

### 2) Frontend

```bash
cd client
npm install
npm run dev
```

Frontend starts on `http://localhost:5173`.

## API endpoints (summary)

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/templates`
- `GET /api/templates/:id`
- `POST /api/favorites/:templateId` (auth)
- `GET /api/favorites` (auth)

