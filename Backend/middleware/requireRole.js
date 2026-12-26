import { SESSION_COOKIE } from "./auth.js";
import { getSession } from "../stores/sessions.js";
import { findById, toPublicUser } from "../stores/users.js";

// RBAC guard: resolves session (if needed) and requires one of the allowed roles.
export function requireRole(...allowedRoles) {
  return async function roleGuard(req, res, next) {
    try {
      if (!req.user) {
        const token = req.cookies?.[SESSION_COOKIE];
        const session = await getSession(token);
        const user = session ? await findById(session.userId) : null;
        if (user) {
          req.user = toPublicUser(user);
          req.sessionToken = token;
        }
      }

      if (!req.user) {
        return res.status(401).json({ success: false, message: "Authentication required." });
      }

      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ success: false, message: "You do not have access to this resource." });
      }

      return next();
    } catch (err) {
      return next(err);
    }
  };
}
