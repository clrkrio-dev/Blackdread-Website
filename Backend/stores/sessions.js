import { randomBytes } from 'node:crypto';

// Server-side sessions, one per signed-in user session. The opaque token
// lives in an http-only cookie; this map is the only place it resolves to a
// user. In memory for now — swap for a database table alongside users.js.
const sessions = new Map();
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function pruneExpired() {
  const now = Date.now();
  for (const [token, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(token);
  }
}

export function createSession(userId) {
  pruneExpired();
  const token = randomBytes(32).toString('hex');
  const expiresAt = Date.now() + SESSION_TTL_MS;
  sessions.set(token, { userId, createdAt: Date.now(), expiresAt });
  return { token, expiresAt };
}

export function getSession(token) {
  if (!token) return null;
  const session = sessions.get(token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    sessions.delete(token);
    return null;
  }
  return session;
}

export function destroySession(token) {
  if (token) sessions.delete(token);
}
