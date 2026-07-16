# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Production build
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

No test runner is configured — there are no test files in this project.

## Architecture

### Stack
- **React 19** with plain `.jsx` (no TypeScript)
- **Vite 8** as the build tool
- **react-router-dom v7** for routing (BrowserRouter + declarative `<Routes>`)
- **React Context only** for state — `AuthContext` (auth) and `ToastContext` (notifications)
- **Native `fetch`** via a custom `apiFetch` utility in `src/lib/api.js` — no React Query, SWR, etc.
- **No UI library** — all styling is custom inline styles referencing CSS custom properties from `src/styles.css`

### Multi-service Backend

The frontend talks to three backend microservices. `apiFetch` in `src/lib/api.js` routes by URL prefix:

| API prefix | Env var | Dev proxy target |
|---|---|---|
| `/api/auth`, `/api/users` | `VITE_USER_SERVICE_URL` | `http://localhost:8081` |
| `/api/books`, `/api/copies` | `VITE_BOOK_SERVICE_URL` | `http://localhost:8082` |
| `/api/loans` | `VITE_LOAN_SERVICE_URL` | `http://localhost:8083` |

In dev, `vite.config.js` proxies `/api/*` to localhost. In production, set the three `VITE_*` env vars (no `.env.example` exists — these are documented only in `src/lib/api.js`).

### Auth & Routing

JWT is stored in `localStorage` (`library_jwt`); user object in `library_user`. `AuthProvider` (`src/lib/auth.jsx`) exposes `user`, `token`, `login()`, `logout()`, `isAuthenticated`, and `isLibrarian` (`user.role === 'LIBRARIAN'`). Any 401 response from `apiFetch` auto-clears storage and hard-redirects to `/login`.

Routes split into three groups in `src/App.jsx`:
- **Public**: `/login`, `/register`
- **Member-only**: `/catalog`, `/books/:id`, `/loans`, `/profile`
- **Librarian-only**: `/dashboard` and all `/dashboard/*` sub-routes

`ProtectedRoute` enforces both authentication and role — a member hitting a librarian route redirects to `/catalog` and vice versa. The root `/` redirects based on role.

Provider tree order: `BrowserRouter` → `AuthProvider` → `ToastProvider` → `Routes`.

### Design System

All styling uses inline style objects referencing CSS custom properties defined in `src/styles.css`. Key tokens:
- `--bg: #f5f2ea` (warm parchment), `--surface: #fffefb`, `--primary: #234739` (forest green), `--accent: #b0782a` (amber)
- `--ui`: system sans-serif; `--serif`: Newsreader (Google Fonts)
- Animations: `fadeUp` on screen `<main>`, `toastIn` for notifications

### Key Files

- `src/App.jsx` — provider tree and all route definitions
- `src/lib/api.js` — `apiFetch` (service routing, auth header injection, 401 guard)
- `src/lib/auth.jsx` — `AuthProvider` and `useAuth` hook
- `src/components/AppChrome.jsx` — sticky header with role-based nav
- `src/components/Toast.jsx` — `ToastProvider` and `useToast` hook
- `src/screens/` — one file per screen; each manages its own local state

### Gotchas

- `src/main.jsx` exposes `window.testLogin(email, password)` as a browser console helper — this is present in production builds.
- The Approvals screen (`src/screens/Approvals.jsx`) fetches user and copy details with individual `apiFetch` calls per loan — no batch endpoint.
- `App.css` exists but is unused by screens.
