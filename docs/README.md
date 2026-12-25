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
- Prisma wiring fixed: `config/database.js` imports the generated client from `../src/generated/prisma/client.ts` (matching `schema.prisma` output), `config/test-database.js` import path fixed, server connects Prisma on startup, and `npm run db:test` added.
- `prisma/schema.prisma` validated and Prisma Client regenerated (Prisma 7.10.1).
- Schema is **not yet synced** to the database (no migrations; DB currently only has an empty `public.users` table), and the app/auth flow is not yet using Prisma/DB.

### Pending / next
- Sync Prisma schema to the database (migration or `db push`) and align existing DB tables.
- Move auth/user persistence from in-memory stores to the database (Prisma).
- Wire real product/cart/order data as needed.

## Database architecture (Prisma / PostgreSQL)

Source: `Backend/prisma/schema.prisma` (PostgreSQL, Prisma Client JS, generated to `Backend/src/generated/prisma`).

### Enums
- `UserRole`: `CUSTOMER`, `ADMIN`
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
- Current runtime auth is still in-memory; DB models are defined but not yet wired into the auth/product/order flows.
