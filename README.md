# LegalEase AI

Upload a contract, lease or agreement (PDF, DOCX, TXT, or pasted text) and get a plain-English summary,
a 0-100 risk score, dangerous clauses, key dates, money details, responsibilities, negotiation tips,
overall advice, a downloadable PDF report, and a chat to ask follow-up questions about the document.

**Stack:** React 19 + Vite + Tailwind (client) · Node/Express (server) · MongoDB + Mongoose · JWT auth ·
Google Gemini (`@google/genai`, default model `gemini-2.5-flash`) · pdf-parse / mammoth · pdf-lib

```
LegalEase-AI/
├── client/   React app (from your my_legalease client folder)
├── server/   Express API
└── package.json   root scripts that run both
```

## Quick start

Requirements: Node 20+ (22 recommended), a MongoDB (local or Atlas), a Gemini API key
(https://aistudio.google.com/app/apikey).

```bash
npm run install:all                      # installs root, server and client dependencies
cp server/.env.example server/.env       # then edit server/.env (see below)
npm run dev                              # API on :5000, app on http://localhost:5173
```

`server/.env`:

| Variable | Notes |
|---|---|
| `MONGO_URI` | e.g. `mongodb://127.0.0.1:27017/legalease-ai` or your Atlas URI. **Required** |
| `JWT_SECRET` | any long random string. **Required** |
| `GEMINI_API_KEY` | needed for analysis and chat |
| `GEMINI_MODEL` | optional, default `gemini-2.5-flash` |
| `CLIENT_URL` | allowed browser origin(s), comma-separated. Default `http://localhost:5173` |
| `PORT`, `JWT_EXPIRES_IN`, `NODE_ENV` | optional |

In development the client calls `/api`, and Vite proxies it to `localhost:5000`, so `client/.env` is not needed.

## Run as one app (production-style)

```bash
npm run start      # builds the client, then the Express server serves API + React app on :5000
```

Open http://localhost:5000. Set `NODE_ENV=production` in `server/.env` for production use.

## Deploying split (as in the original project)

- **Server → Render:** root dir `server/` (`render.yaml` included). Set `MONGO_URI`, `JWT_SECRET`,
  `GEMINI_API_KEY`, `CLIENT_URL` (your Vercel URL).
- **Client → Vercel:** root dir `client/`, set `VITE_API_URL=https://<your-render-app>/api`.
  `vercel.json` handles SPA rewrites.
- **Database → MongoDB Atlas:** allow your server's IP (or `0.0.0.0/0`) and use the connection string as `MONGO_URI`.

## API

All `/api/documents/*` routes need `Authorization: Bearer <token>`.

| Method | Endpoint | |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | returns `{ token, user }` |
| GET | `/api/auth/me` | current user |
| PUT | `/api/auth/profile`, `/api/auth/password` | |
| POST | `/api/documents/upload` | multipart `file` (+ optional `title`); PDF/DOCX/TXT, 15 MB max |
| POST | `/api/documents/paste` | `{ title?, text }` |
| GET | `/api/documents` | `?search=&page=&limit=` |
| GET | `/api/documents/:id`, `/:id/status` | |
| DELETE | `/api/documents/:id` | |
| GET | `/api/documents/:id/report` | PDF report |
| GET | `/api/documents/stats/overview` | dashboard stats |
| POST/GET | `/api/documents/:id/chat` | send message / history |
| GET | `/api/health` | |

Analysis runs in the background: the upload returns immediately with `status: "processing"` and the
client polls until it is `completed` or `failed` (failed documents carry a readable `errorMessage`).

## Disclaimer

AI-generated analysis is for information only and is not legal advice.
