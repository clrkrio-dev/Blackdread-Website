import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PageShell from '../components/PageShell/PageShell';
import Button from '../components/Button/Button';
import { writeJSON } from '../utils/storage';
import './Login.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The separate login page (/login). It uses the dashboard chrome (PageShell)
// and the same tokens, headings and buttons as the other pages.
// Accounts are checked by the backend when VITE_API_URL is set
// (POST {VITE_API_URL}/api/auth/login, expecting { token, user }); until the
// backend auth endpoint exists, signing in shows a not-connected note instead
// of pretending to log anyone in.
export default function LoginPage() {
  const navigate = useNavigate();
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

    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl) {
      setNote('Login is not connected yet. Nothing has been signed in.');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await axios.post(`${apiUrl.replace(/\/$/, '')}/api/auth/login`, {
        email: email.trim(),
        password,
      });
      if (data?.token) {
        writeJSON('blackdread-session-v1', { token: data.token, user: data.user ?? null });
      }
      navigate('/home');
    } catch (err) {
      setNote(err.response?.data?.message || 'Login failed. Check your email and password, then try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <h1 className="h-xl fuzz">Login</h1>
            <p className="mono login-meta">Members / Drop 01 access</p>
          </div>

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

            <p className="mono dim login-help">Returning members only / Accounts open with Drop 01</p>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
