# BLACKDREAD

Blackdread is a full-stack streetwear web app with a Vite + React frontend and an Express + Prisma/PostgreSQL backend.

## Project structure

```text
Blackdread Website/
├── Frontend/   # React + Vite app
├── Backend/    # Express API + Prisma
└── docs/       # Project notes / progress / architecture
```

## Requirements

- Node.js (project tested with Node v26)
- npm
- PostgreSQL

## Setup

### 1) Backend

```powershell
cd "C:\Users\johnc\Documents\Blackdread Website\Backend"
npm install
```

Create/check `Backend/.env`:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/blackdread_db
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secret
```

Sync DB schema and (optional) seed catalog:

```powershell
npx prisma db push
npm run db:seed
```

Run backend:

```powershell
npm run dev
# or
npm start
```

Backend runs at `http://localhost:5000`.

### 2) Frontend

```powershell
cd "C:\Users\johnc\Documents\Blackdread Website\Frontend"
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

The frontend API client defaults to `http://localhost:5000` in development. You can override with `Frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Demo accounts

| Role | Email | Password |
|---|---|---|
| CUSTOMER | `customer@blackdread.dev` | `Demo1234!` |
| ADMIN | `admin@blackdread.dev` | `Demo1234!` |
| OWNER | `owner@blackdread.dev` | `Demo1234!` |

Login page: `/login`

## Roles and dashboards (RBAC)

- `CUSTOMER` → `/dashboard/customer`
- `ADMIN` → `/admin`
- `OWNER` → `/dashboard/owner`

`/home` redirects to the signed-in user’s role dashboard. Protected routes require login; role routes require the matching role.

## Main routes (frontend)

- `/` — landing page
- `/shop` — shop
- `/details` — details
- `/about` — about
- `/login` — login
- `/register` — register
- `/logout` — logout
- `/home` — role redirect
- `/dashboard/customer` — customer dashboard
- `/dashboard/owner` — owner dashboard
- `/admin/*` — admin dashboard/pages

## Backend API (summary)

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/dashboard` (role-aware, auth required)
- `GET /api/dashboard/customer|admin|owner` (RBAC)
- `GET /api/products`, `GET /api/products/:id`
- `POST/PATCH/DELETE /api/products` (ADMIN)
- `POST /api/products/:productId/variants`, `PATCH /api/variants/:id` (ADMIN)
- `PATCH /api/inventory/:variantId` (ADMIN)
- `GET /api/admin/analytics` (ADMIN) — aggregated store analytics
- `GET /api/admin/customers|orders|payments` (ADMIN) — admin tab data
- `GET /api/owner/analytics|orders|payments|customers|settings` (OWNER) — owner tab data
- `GET/PATCH /api/admin/settings`, `PUT /api/{admin|owner}/settings/:key` — editable store settings
- `POST /api/orders`, `GET /api/orders/mine`, `POST /api/orders/:id/payment` (signed-in) — checkout/orders; write APIs are zod-validated (400 on invalid input)

## Useful backend commands

```powershell
npm run dev       # start API (nodemon)
npm start         # start API
npm run db:test   # test DB connection
npm run db:seed   # seed catalog products
npx prisma db push
npx prisma generate
```

## Notes

- Auth users are DB-backed (Prisma). Sessions are DB-backed (survive backend restarts).
- Product/variant/inventory APIs are DB-backed.
- Frontend shop loads products from `/api/products` with fallback to local visual catalog data.
- More details: `docs/README.md`.
