import { randomUUID } from 'node:crypto';
import bcrypt from 'bcrypt';
import prisma from '../config/database.js';

// DB-backed user store (Prisma). Routes use createUser/findByEmail/findById.
const normalizeEmail = (email) => email.trim().toLowerCase();

export function toPublicUser(user) {
  if (!user) return null;
  const iso = (v) => (v instanceof Date ? v.toISOString() : v ?? null);
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role ?? 'CUSTOMER',
    createdAt: iso(user.createdAt),
    updatedAt: iso(user.updatedAt),
  };
}

export async function createUser({ name, email, password, role = 'CUSTOMER' }) {
  const normalized = normalizeEmail(email);
  const existing = await prisma.user.findUnique({ where: { email: normalized } });
  if (existing) return null;

  const user = await prisma.user.create({
    data: {
      id: randomUUID(),
      name: (name || normalized.split('@')[0]).trim(),
      email: normalized,
      passwordHash: await bcrypt.hash(password, 12),
      role,
    },
  });
  return user;
}

export async function findByEmail(email) {
  return prisma.user.findUnique({ where: { email: normalizeEmail(email) } });
}

export async function findById(id) {
  return prisma.user.findUnique({ where: { id } });
}
