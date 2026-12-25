# BLACKDREAD — System Progress

## Last progress (2026-12-25)

### Frontend (Vite + React)
- Landing page (`/`) redesigned/aligned with the dashboard design (OXGN-inspired full-bleed hero slider, benefits strip, category tiles, manifesto) and sharing the same design tokens/components.
- Separate pages/routes: `/` landing, `/home` main dashboard, `/shop`, `/details`, `/about`, `/login`, `/register` (unknown routes redirect to `/`).
- Dashboard (`/home`) is protected: unauthenticated users are redirected to `/login` and returned to their intended route after login/register.
- Login + register pages added (cookie/session-based auth flow via API).
- All footers unified to the landing footer style (wordmark + horizontal Instagram / Facebook / Contact links).
- Favicon/icon links fixed and added (`favicon-16/32.png`, `apple-touch-icon.png`, `theme-color`).

### Backend (Express)
- Auth endpoints implemented: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
- Per-user session uses an `httpOnly` `bd_session` cookie (server-side session store, bcrypt passwords, zod validation, rate-limited auth routes).
- Auth storage is currently **in-memory** (`stores/users.js`, `stores/sessions.js`) — users/sessions reset on server restart.

### Database / Prisma
- PostgreSQL connection verified reachable with the configured `DATABASE_URL` (`localhost:5432`, db `blackdread_db`, PostgreSQL 18.7).
- Prisma wiring fixed: `config/database.js` now imports the generated client from `../src/generated/prisma/client.ts` (matching `schema.prisma` output), `config/test-database.js` import path fixed, server connects Prisma on startup, and `npm run db:test` added.
- Prisma schema (`User`, `Product`) is **not yet synced** to the database (no migrations; DB currently only has an empty `public.users` table), and the app/auth flow is not yet using Prisma/DB.

### Pending / next
- Sync Prisma schema to the database (migration or `db push`) and align existing DB tables.
- Move auth/user persistence from in-memory stores to the database (Prisma).
- Wire real product/cart/order data as needed.
