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

## Development progress (2026-12-26)

This section tracks the completed work on the BLACKDREAD system.

### Backend
- **Write validation**: all admin/owner write APIs are zod-validated (`Backend/validation/writeSchemas.js`); invalid input returns 400.
- **Product lookup by slug**: product/variant endpoints accept UUID or slug.
- **DB-backed auth + sessions**: users are Prisma-backed; sessions use SHA-256 token hashes in the `Session` table (httpOnly cookie), so they survive backend restarts.
- **Orders & checkout**: `POST /api/orders` (stock check/decrement + SALE movements), `GET /api/orders/mine`, `POST /api/orders/:id/payment`; COD, GCash, Maya, Online banking, PayMongo and bank transfer.
- **Owner mirrors**: owner gets mirrored OWNER-only `/api/owner/*` endpoints.
- **Store settings**: stored in `StoreSetting`, editable via `GET/PATCH /api/admin/settings` and `PUT /api/{admin|owner}/settings/:key`; public `GET /api/settings/store`.
- **Catalog limit** raised to 1000; admin products page paginated (10/page) with preview toggle.
- **Payment providers**: enum + zod schema extended with GCash, Maya, Online banking.

### Frontend (customer side)
- **Cart wiring for DB-backed products**: cart lines carry product snapshots; add-to-bag works from catalog cards and product details; checkout maps cart lines to real DB variant IDs (size/color matching with normalization).
- **Customer nav tabs**: Home | Shop | Categories | Wishlist | Cart | My Account (CUSTOMER_MENU).
- **Customer Home**: announcement bar, hero banner with styled "Shop now" CTA, featured categories, new arrivals, best sellers, featured collection, promotional banner, customer reviews, newsletter.
- **Customer Categories**: Men / Women / Unisex groups with image cards, title overlay, subcategory navigation, and featured products per category; links open the filtered shop.
- **Wishlist**: persisted in localStorage; toggle from product cards and product details; wishlist tab shows count, product grid, Remove, Move to cart, stock status, and an empty state.
- **Cart tab** (`/dashboard/customer/cart`): quantity controls, size/color change per line, remove, coupon code (BLACKDREAD = 10% off), subtotal, shipping (free over threshold from store settings), total, and continue-shopping link.
- **Product details**: new `/product/:slug` page with image, price, color, stock, size picker, size guide, reviews placeholder, add-to-bag and wishlist toggle.
- **Header ACCOUNT link** routes to the role profile; role description block removed from profile cards.

### Verification
- Frontend `npm run build` and `npm run lint` pass.
- E2E checks passed: validation 400s, slug lookup, session restart persistence, order create/payment, owner endpoints, editable settings, pagination, checkout flow; admin menu tabs and API RBAC matrix re-verified.
