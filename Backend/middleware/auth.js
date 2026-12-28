import { getSession } from '../stores/sessions.js';
import { findById, toPublicUser } from '../stores/users.js';

export const SESSION_COOKIE = 'bd_session';

export function sessionCookieOptions(maxAge) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    ...(maxAge ? { maxAge } : {}),
  };
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[SESSION_COOKIE];
    const session = await getSession(token);
    const user = session ? await findById(session.userId) : null;
    if (!user) {
      return res.status(401).json({ success: false, message: 'Not signed in.' });
    }
    req.user = toPublicUser(user);
    req.sessionToken = token;
    return next();
  } catch (err) {
    return next(err);
  }
}
