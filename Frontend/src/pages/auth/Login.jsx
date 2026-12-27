import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PageShell from '../../components/PageShell/PageShell';
import Button from '../../components/Button/Button';
import { useAuth } from '../../hooks/useAuth';
import { apiEnabled } from '../../utils/api';
import './auth.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The separate login page (/login). Signing in asks the backend for a
// session: it sets an http-only cookie (see AuthProvider), so the token
// never reaches JavaScript storage.
export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  // back to wherever the dashboard guard sent us from (defaults to /home)
  const from = location.state?.from;
  const afterAuth = from ? `${from.pathname}${from.search || ''}${from.hash || ''}` : '/home';
  const { user, loading, login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!EMAIL_RE.test(email.trim())) errors.email = 'Enter a valid email address';
    if (!password) errors.password = 'Enter your password';
    setFieldErrors(errors);
    setNote('');
    if (Object.keys(errors).length > 0) return;

    if (!apiEnabled) {
      setNote('Login server is not configured. Nothing has been signed in.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(afterAuth);
    } catch (err) {
      setNote(err.response?.data?.message || 'Login failed. Check your email and password, then try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="sec">
        <div className="wrap auth-layout">
          <div className="auth-head">
            <p className="mono login-meta">Members / Drop 01 access</p>
            <h1 className="h-xl fuzz">Login</h1>
            <p className="auth-lead">Sign in to enter the site.</p>
          </div>

          {loading ? (
            <p className="mono dim">Checking your session…</p>
          ) : user ? (
            <div className="login-form">
              <p className="mono login-note">
                Signed in as {user.name} ({user.email})
              </p>
              <div className="login-actions">
                <Button to="/home">Enter the site</Button>
                <Button variant="ghost" onClick={() => logout()}>Log out</Button>
              </div>
            </div>
          ) : (
            <form className="login-form" onSubmit={onSubmit} noValidate>
              <div className="login-field">
                <label className="mono login-label" htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  className="login-input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
                  autoFocus
                />
                {fieldErrors.email && (
                  <p className="mono login-error" id="login-email-error">{fieldErrors.email}</p>
                )}
              </div>

              <div className="login-field">
                <label className="mono login-label" htmlFor="login-password">Password</label>
                <div className="login-password-row">
                  <input
                    id="login-password"
                    className="login-input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
                  />
                  <button
                    type="button"
                    className="mono login-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mono login-error" id="login-password-error">{fieldErrors.password}</p>
                )}
              </div>

              {note && (
                <p className="mono login-note" role="alert">{note}</p>
              )}

              <Button type="submit" className="login-submit" disabled={submitting}>
                {submitting ? 'Signing in…' : 'Log in'}
              </Button>

              <p className="mono dim login-help">
                New here? <Link to="/register">Create an account</Link>
              </p>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
