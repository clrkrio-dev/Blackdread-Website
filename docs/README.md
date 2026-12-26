# BLACKDREAD — System Progress

## Last progress (2026-12-25)

### Frontend (Vite + React)
- Landing page (`/`) redesigned/aligned with the dashboard design (OXGN-inspired full-bleed hero slider, benefits strip, category tiles, manifesto) and sharing the same design tokens/components.
- Separate pages/routes: `/` landing, `/home` main dashboard, `/shop`, `/details`, `/about`, `/login`, `/register` (unknown routes redirect to `/`).
- Dashboard (`/home`) is protected: unauthenticated users are redirected to `/login` and returned to their intended route after login/register.
- Login + register pages added (cookie/session-based auth flow via API).
- Role dashboards added with RBAC: `/home` redirects by role to `/dashboard/customer`, `/admin`, or `/dashboard/owner`; each role is guarded to its own dashboard base only (route-guarded on frontend).
- Shop catalog aligned to backend: frontend loads `/api/products` (merged with local visual fields) with fallback to static catalog.
- All footers unified to the landing footer style (wordmark + horizontal Instagram / Facebook / Contact links).
- Favicon/icon links fixed and added (`favicon-16/32.png`, `apple-touch-icon.png`, `theme-color`).

### Backend (Express)
- Auth endpoints implemented: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
- Per-user session uses an `httpOnly` `bd_session` cookie (server-side session store, bcrypt passwords, zod validation, rate-limited auth routes).
- Users are stored in PostgreSQL via Prisma (`stores/users.js` is DB-backed). Sessions are DB-backed too (`stores/sessions.js`, hashed tokens in the `Session` table) and survive restarts.
- RBAC added: roles `CUSTOMER`/`ADMIN`/`OWNER`, `requireRole(...)` middleware, and role-protected dashboard API endpoints (`/api/dashboard`, `/api/dashboard/customer|admin|owner`).

### Database / Prisma
- PostgreSQL connection verified reachable with the configured `DATABASE_URL` (`localhost:5432`, db `blackdread_db`, PostgreSQL 18.7).
- Prisma wiring fixed: `config/database.js` imports the generated client from `../src/generated/prisma/client.ts` (matching `schema.prisma` output), `config/test-database.js` import path fixed, server connects Prisma on startup, and `npm run db:test` added.
- `prisma/schema.prisma` validated and Prisma Client regenerated (Prisma 7.10.1).
- Schema synced to the database with `prisma db push` (all model tables created). `npm run db:test` passes (connects + counts all tables).
- Catalog seed added (`npm run db:seed`) to align DB products/variants with the frontend catalog slugs.

### Pending / next
- Sessions are DB-backed.
- Wire real cart/order/checkout flows end-to-end (cart/orders models exist in schema).
- Add migrations/history (`prisma migrate`) when ready for a stable schema workflow.

## Database architecture (Prisma / PostgreSQL)

Source: `Backend/prisma/schema.prisma` (PostgreSQL, Prisma Client JS, generated to `Backend/src/generated/prisma`).

### Enums
- `UserRole`: `CUSTOMER`, `ADMIN`, `OWNER`
- `OrderStatus`: `PENDING_PAYMENT`, `PAID`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`, `REFUNDED`
- `PaymentStatus`: `PENDING`, `PROCESSING`, `SUCCEEDED`, `FAILED`, `CANCELLED`, `REFUNDED`
- `PaymentProvider`: `PAYMONGO`, `CASH_ON_DELIVERY`, `BANK_TRANSFER`, `OTHER`
- `InventoryMovementType`: `RESTOCK`, `SALE`, `RETURN`, `ADJUSTMENT`, `RESERVATION`, `RELEASE`

### Models & relationships

| Model | Purpose | Key fields | Relationships |
|---|---|---|---|
| `User` | Customer/admin account | `id` (uuid), `name`, `email` (unique), `passwordHash`, `role` | 1–N `Address`, 1–1 `Cart`, 1–N `Order` |
| `Address` | Saved shipping address | recipient/phone/address fields, `isDefault`, PH default country | N–1 `User` (cascade delete) |
| `Product` | Catalog product | `name`, `slug` (unique), `category`, `price` (Decimal 10,2), `isActive`, `isFeatured` | 1–N `ProductVariant`, 1–N `ProductImage` |
| `ProductImage` | Product image | `imageUrl`, `altText`, `position` | N–1 `Product` (cascade delete) |
| `ProductVariant` | Sellable SKU/size/color variant | `sku` (unique), `size`, `color`, `stock`; unique (`productId`,`size`,`color`) | N–1 `Product`; 1–N `InventoryMovement`, `CartItem`, `OrderItem` |
| `InventoryMovement` | Stock audit trail | `type`, `quantityChange`, `stockBefore`, `stockAfter`, `reference`, `note` | N–1 `ProductVariant` (restrict delete) |
| `Cart` | One active cart per user | `userId` (unique) | 1–1 `User` (cascade delete), 1–N `CartItem` |
| `CartItem` | Item in cart | `quantity`; unique (`cartId`,`variantId`) | N–1 `Cart` (cascade), N–1 `ProductVariant` (restrict) |
| `Order` | Placed order snapshot | `orderNumber` (unique), `status`, `subtotal/shippingFee/total` (Decimal 10,2), `currency` (PHP), shipping snapshot fields | N–1 `User` (restrict), 1–N `OrderItem`, 1–N `Payment` |
| `OrderItem` | Ordered line snapshot | product/variant snapshot (`productName`, `sku`, `size`, `color`), `unitPrice`, `quantity`, `lineTotal` | N–1 `Order` (cascade), N–1 `ProductVariant` (restrict) |
| `Payment` | Payment attempt/record | `provider`, `status`, `amount` (Decimal 10,2), `providerReference` (unique), `idempotencyKey` (unique), `paidAt` | N–1 `Order` (restrict), 1–N `PaymentWebhookEvent` |
| `PaymentWebhookEvent` | Provider webhook log | `providerEventId` (unique), `eventType`, `payload` (Json), `processedAt` | N–1 `Payment` (restrict) |

### Notes
- Money fields use `Decimal(10,2)`; default currency is `PHP`.
- IDs use UUIDs (`@default(uuid())`).
- `OrderItem` stores product/variant snapshots so order history remains stable if catalog data changes.
- Deletions that would break history are restricted (e.g. variant/order/payment references); cart/address children cascade from their owner.
- Auth users and sessions are DB-backed. Product/variant/inventory/order routes query the DB.

## Backend API management

Base URL (dev): `http://localhost:5000` (from `Backend/.env` `PORT`, default 5000).  
Frontend origin/CORS: `CLIENT_URL` (default `http://localhost:5173`), credentials enabled.

### Run / manage
```powershell
cd "C:\Users\johnc\Documents\Blackdread Website\Backend"
npm install
npm run dev      # start API with nodemon (connects Prisma on startup)
npm start        # start API with node
npm run db:test  # test Prisma/Postgres connection
```

Notes: requires `Backend/.env` (`DATABASE_URL`, `PORT`, `NODE_ENV`, `CLIENT_URL`, `JWT_SECRET`). The server connects to the database during startup (`prisma.$connect()`).

### Auth / security
- Session auth: `httpOnly` `bd_session` cookie (server-side DB session; 7-day TTL). Use `credentials: true` / `withCredentials` from the frontend.
- `GET /api/auth/me` requires a valid session (`401` when not signed in).
- Admin-protected routes (catalog/inventory operations) require a signed-in `ADMIN` user (`requireAdmin` resolves session; returns `401` unauthenticated / `403` non-admin).
- Auth endpoints are rate-limited (`/api/auth`, 100 req / 15 min).
- Global middleware: `helmet`, CORS, JSON body parser (`1mb`), cookie parser, 404 handler, error handler.

### Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | Public | Health check (`success`, message, environment). |
| POST | `/api/auth/register` | Public | Register `{ name?, email, password }`; creates session cookie; returns user. |
| POST | `/api/auth/login` | Public | Login `{ email, password }`; creates session cookie; returns user. |
| POST | `/api/auth/logout` | Public | Destroys session and clears cookie. |
| GET | `/api/auth/me` | Session | Returns current signed-in user. |
| GET | `/api/dashboard` | Session | Returns role-aware dashboard payload for the signed-in user. |
| GET | `/api/dashboard/customer` | Role: `CUSTOMER` | Customer dashboard payload (RBAC-protected). |
| GET | `/api/dashboard/admin` | Role: `ADMIN` | Admin dashboard payload (RBAC-protected). |
| GET | `/api/dashboard/owner` | Role: `OWNER` | Owner dashboard payload (RBAC-protected). |
| GET | `/api/products` | Public | List products (query: `page`, `limit`, `search`, `category`, `activeOnly`, `sort`). |
| GET | `/api/products/:id` | Public | Get product by id (includes images/variants). |
| POST | `/api/products` | Admin | Create product. |
| PATCH | `/api/products/:id` | Admin | Update product. |
| DELETE | `/api/products/:id` | Admin | Archive product (sets inactive/unfeatured). |
| POST | `/api/products/:productId/variants` | Admin | Create product variant. |
| PATCH | `/api/variants/:id` | Admin | Update variant. |
| PATCH | `/api/inventory/:variantId` | Admin | Adjust inventory (`quantityChange`, `note`); records inventory movement. |
| GET | `/api/admin/analytics` | Admin | Aggregated analytics (catalog, stock, categories, users, orders, payments, recent movements, low stock). |
| GET | `/api/admin/customers` | Admin | Customer accounts (query: `page`, `limit`, `search`, `role`). |
| GET | `/api/admin/orders` | Admin | Orders list with customer/items (query: `page`, `limit`, `status`). |
| GET | `/api/admin/payments` | Admin | Payments list with order reference (query: `page`, `limit`, `status`). |
| GET/PUT | `/api/admin/settings`, `/api/admin/settings/:key` | Admin | Store settings list + update one whitelisted key. |
| GET | `/api/owner/analytics|orders|payments|customers` | Owner | Same data shapes as admin endpoints, OWNER only. |
| GET/PUT | `/api/owner/settings`, `/api/owner/settings/:key` | Owner | System status + settings update (OWNER). |
| POST | `/api/orders` | Session | Create order from variant items + address snapshot (zod-validated; decrements stock, writes SALE movements). |
| GET | `/api/orders/mine` | Session | Signed-in customer's own orders with items/payments. |
| POST | `/api/orders/:id/payment` | Session | Create a payment record for own order (provider + optional idempotency key). |
| GET | `/api/settings/store` | Public | Checkout shipping threshold/fee + currency from store settings. |

### Response / error shape
- Success: `{ "success": true, ... }` (data/list payload varies by endpoint).
- Errors: `{ "success": false, "message": "..." }` (validation errors include `errors`).
- Common statuses: `400` validation, `401` not signed in, `403` admin required, `404` not found, `409` conflict/insufficient inventory, `500` server error.

### Current status / caveat
- API server boots and auth/health/guard routes work.
- Prisma schema is synced to PostgreSQL (`db push`); DB-backed product/variant/inventory routes query the real DB.
- Auth users are DB-backed (Prisma); sessions are DB-backed.
- Frontend shop loads catalog from `/api/products` (with fallback to local static catalog for visual fields/resilience). Use `prisma migrate dev` when you want versioned migrations.
