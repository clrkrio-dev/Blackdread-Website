import { SESSION_COOKIE } from "./auth.js";
import { getSession } from "../stores/sessions.js";
import { findById, toPublicUser } from "../stores/users.js";

// Resolves the session (if auth middleware didn't already) then requires ADMIN.
export async function requireAdmin(req, res, next) {
  try {
    if (!req.user) {
      const token = req.cookies?.[SESSION_COOKIE];
      const session = getSession(token);
      const user = session ? await findById(session.userId) : null;
      if (user) {
        req.user = toPublicUser(user);
        req.sessionToken = token;
      }
    }
  } catch (err) {
    return next(err);
  }

  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  if (!["ADMIN", "OWNER"].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: "Administrator access required.",
    });
  }

  next();
}