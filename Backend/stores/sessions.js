import { createHash, randomBytes } from 'node:crypto';
import prisma from '../config/database.js';

// DB-backed server-side sessions, one row per signed-in session. The opaque
// token lives in an http-only cookie; only its SHA-256 hash is stored, so a
// database leak does not leak usable session tokens. Sessions survive
// backend restarts (unlike the previous in-memory store).
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const hashToken = (token) => createHash('sha256').update(token).digest('hex');

export async function createSession(userId) {
  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } }).catch(() => {});
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await prisma.session.create({
    data: { tokenHash: hashToken(token), userId, expiresAt },
  });
  return { token, expiresAt: expiresAt.getTime() };
}

export async function getSession(token) {
  if (!token) return null;
  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
  });
  if (!session) return null;
  if (session.expiresAt <= new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  return session;
}

export async function destroySession(token) {
  if (!token) return;
  await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
}
