import { getSession } from '../stores/sessions.js';
import { findById, toPublicUser } from '../stores/users.js';

export const SESSION_COOKIE = 'bd_session';

// http-only so page scripts can't read the session token; lax so it rides
// along on same-site requests from the frontend; secure only in production.
export function sessionCookieOptions(maxAge) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    ...(maxAge ? { maxAge } : {}),
  };
}

// Gate for routes that need a signed-in user: resolves the bd_session
// cookie to a user, or answers 401.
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
