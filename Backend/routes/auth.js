import { Router } from 'express';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { createUser, findByEmail, toPublicUser } from '../stores/users.js';
import { createSession, destroySession } from '../stores/sessions.js';
import { SESSION_COOKIE, requireAuth, sessionCookieOptions } from '../middleware/auth.js';

const router = Router();

const credentials = {
  email: z.string().trim().toLowerCase().email(),
  // bcrypt only uses the first 72 bytes of a password, so cap at 72 chars
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
};
const registerSchema = z.object({
  name: z.string().trim().max(60).optional(),
  ...credentials,
});
const loginSchema = z.object(credentials);

function fail(res, status, message) {
  return res.status(status).json({ success: false, message });
}

// start a new server-side session for this user and put its token in a cookie
async function issueSession(res, user) {
  const { token, expiresAt } = await createSession(user.id);
  res.cookie(SESSION_COOKIE, token, sessionCookieOptions(expiresAt - Date.now()));
}

router.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return fail(res, 400, parsed.error.issues[0]?.message ?? 'Check the form and try again.');
  }
  const user = await createUser(parsed.data);
  if (!user) {
    return fail(res, 409, 'An account with this email already exists.');
  }
  await issueSession(res, user);
  return res.status(201).json({ success: true, user: toPublicUser(user) });
});

router.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return fail(res, 400, parsed.error.issues[0]?.message ?? 'Check the form and try again.');
  }
  const user = await findByEmail(parsed.data.email);
  const passwordOk = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!passwordOk) {
    return fail(res, 401, 'Invalid email or password.');
  }
  await issueSession(res, user);
  return res.json({ success: true, user: toPublicUser(user) });
});

router.post('/logout', async (req, res) => {
  await destroySession(req.cookies?.[SESSION_COOKIE]);
  res.clearCookie(SESSION_COOKIE, sessionCookieOptions());
  return res.json({ success: true });
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({ success: true, user: req.user });
});

export default router;
