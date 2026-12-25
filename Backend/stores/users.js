import { randomUUID } from 'node:crypto';
import bcrypt from 'bcrypt';

// In-memory user store for now (the Prisma schema/database in
// config/database.js is not set up yet). Swap these functions for Prisma
// queries later — the routes only use createUser/findByEmail/findById.
const byEmail = new Map();
const byId = new Map();

const normalizeEmail = (email) => email.trim().toLowerCase();

export function toPublicUser(user) {
  if (!user) return null;
  return { id: user.id, name: user.name, email: user.email, role: user.role ?? 'CUSTOMER' };
}

export async function createUser({ name, email, password, role = 'CUSTOMER' }) {
  const normalized = normalizeEmail(email);
  if (byEmail.has(normalized)) return null;

  const user = {
    id: randomUUID(),
    name: (name || normalized.split('@')[0]).trim(),
    email: normalized,
    passwordHash: await bcrypt.hash(password, 12),
    role,
    createdAt: new Date().toISOString(),
  };
  byEmail.set(normalized, user);
  byId.set(user.id, user);
  return user;
}

export function findByEmail(email) {
  return byEmail.get(normalizeEmail(email)) ?? null;
}

export function findById(id) {
  return byId.get(id) ?? null;
}
