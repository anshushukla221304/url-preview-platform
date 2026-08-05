# URL Preview Application

A full-stack app where a user can sign up, log in, submit a website link, see a preview
of it (title, description, image pulled from the page's Open Graph / meta tags), and
view all previously saved previews.

**Stack:** React (Vite) frontend + FastAPI backend + SQLite database, JWT auth.

## Project Structure

```
url-preview-app/
├── backend/
│   ├── app/
│   │   ├── main.py        # FastAPI app & routes
│   │   ├── models.py      # SQLAlchemy models (User, Preview)
│   │   ├── schemas.py     # Pydantic request/response schemas
│   │   ├── auth.py        # Password hashing + JWT handling
│   │   ├── preview.py     # Fetches a URL and extracts OG/meta preview data
│   │   └── database.py    # SQLite engine/session setup
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/    # Login, Signup, Dashboard, PreviewCard, ProtectedRoute
    │   ├── api.js          # Axios client (auth header injection, endpoints)
    │   ├── AuthContext.jsx # React context for auth state
    │   └── App.jsx
    └── package.json
```

## How it works

1. User signs up / logs in — backend issues a JWT, stored in the browser (localStorage).
2. User pastes a URL into the input box and submits.
3. Backend fetches that page server-side, parses `og:title`, `og:description`,
   `og:image` (with fallbacks to `<title>` and the generic `description` meta tag),
   and saves the result tied to the logged-in user.
4. All of the user's saved previews are listed below the form, most recent first,
   and reload automatically whenever they log back in.

## Running locally

### 1. Backend (FastAPI)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. A `app.db` SQLite file is
created automatically on first run. Interactive API docs: `http://localhost:8000/docs`.

### 2. Frontend (React)

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### 3. Use it

Open `http://localhost:5173`, sign up with an email + password, log in, and start
submitting URLs (e.g. `github.com`, `nytimes.com`).

## Notes / possible improvements

- `SECRET_KEY` for JWT signing defaults to a dev value in `auth.py` — set the
  `SECRET_KEY` environment variable before deploying anywhere real.
- Preview generation relies on the target site exposing Open Graph meta tags, which
  most modern sites do. Sites that block server-side fetches or render everything
  client-side (heavy JS SPAs) may return a title-only preview.
- CORS is currently locked to `http://localhost:5173`; update `main.py` if you deploy
  the frontend elsewhere.
