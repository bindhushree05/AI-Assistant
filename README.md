# Study Mate AI

## Run locally

Use Node.js 22.13 or newer. The API uses MongoDB; set `MONGO_URI` and
`JWT_SECRET` in `frontend/backend/.env` before starting it.

From this directory, start the API and frontend in separate terminals:

```bash
npm run dev
```

```bash
npm run dev:web
```

Open the Vite URL printed by the frontend. Vite forwards `/api` requests to
the API at `http://localhost:5000`.

The API supports `POST /api/auth/signup` and `POST /api/auth/login`.
Configure `PORT` in the backend environment to change the API port.
