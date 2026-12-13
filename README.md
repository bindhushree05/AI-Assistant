# Study Mate AI

## Run locally

Use Node.js 22.13 or newer. Copy `frontend/backend/.env.example` to
`frontend/backend/.env`, then set `MONGO_URI`, `JWT_SECRET`, and
`GEMINI_API_KEY` before starting the API. Create a Gemini API key in
[Google AI Studio](https://aistudio.google.com/app/apikey). Keep the key in the
backend environment only; never add it to frontend variables or source control.

From this directory, start the API and frontend in separate terminals:

```bash
npm run dev
```

```bash
npm run dev:web
```

Open the Vite URL printed by the frontend. Vite forwards `/api` requests to
the API at `http://localhost:5000`.

The API supports `POST /api/auth/signup`, `POST /api/auth/login`, and
`POST /api/chat`. Chat requires a logged-in bearer token and accepts
`{ "question": "..." }` (up to 500 characters), returning `{ "answer": "..." }`.
Configure `PORT` in the backend environment to change the API port.

For Render, add `MONGO_URI`, `JWT_SECRET`, and `GEMINI_API_KEY` in the backend
service's Environment settings. Do not add the Gemini key to frontend build
variables. The default Gemini model is `gemini-2.5-flash`; set `GEMINI_MODEL` to
override it.
