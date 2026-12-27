import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PageShell from '../../components/PageShell/PageShell';
import Button from '../../components/Button/Button';
import { useAuth } from '../../hooks/useAuth';
import { apiEnabled } from '../../utils/api';
import './auth.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The separate register page (/register). Creating an account also starts a
// session (the backend sets the http-only cookie), so it lands signed in.
export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  // back to wherever the dashboard guard sent us from (defaults to /home)
  const from = location.state?.from;
  const afterAuth = from ? `${from.pathname}${from.search || ''}${from.hash || ''}` : '/home';
  const { user, loading, register, logout } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!name.trim()) errors.name = 'Enter your name';
    if (!EMAIL_RE.test(email.trim())) errors.email = 'Enter a valid email address';
    if (password.length < 8) errors.password = 'Password must be at least 8 characters';
    if (confirm !== password) errors.confirm = 'Passwords do not match';
    setFieldErrors(errors);
    setNote('');
    if (Object.keys(errors).length > 0) return;

    if (!apiEnabled) {
      setNote('Login server is not configured. Nothing has been created.');
      return;
    }

    setSubmitting(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      navigate(afterAuth);
    } catch (err) {
      setNote(err.response?.data?.message || 'Could not create your account. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const field = (id, label, errorId, error, input) => (
    <div className="login-field">
      <label className="mono login-label" htmlFor={id}>{label}</label>
      {input}
      {error && (
        <p className="mono login-error" id={errorId}>{error}</p>
      )}
    </div>
  );

  return (
    <PageShell>
      <section className="sec">
        <div className="wrap auth-layout">
          <div className="auth-head">
            <p className="mono login-meta">Members / Join Drop 01</p>
            <h1 className="h-xl fuzz">Register</h1>
            <p className="auth-lead">Create your account to access the drop.</p>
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
              {field('register-name', 'Name', 'register-name-error', fieldErrors.name, (
                <input
                  id="register-name"
                  className="login-input"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'register-name-error' : undefined}
                  autoFocus
                />
              ))}

              {field('register-email', 'Email', 'register-email-error', fieldErrors.email, (
                <input
                  id="register-email"
                  className="login-input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'register-email-error' : undefined}
                />
              ))}

              <div className="login-field">
                <label className="mono login-label" htmlFor="register-password">Password</label>
                <div className="login-password-row">
                  <input
                    id="register-password"
                    className="login-input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? 'register-password-error' : undefined}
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
                  <p className="mono login-error" id="register-password-error">{fieldErrors.password}</p>
                )}
              </div>

              {field('register-confirm', 'Confirm password', 'register-confirm-error', fieldErrors.confirm, (
                <input
                  id="register-confirm"
                  className="login-input"
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.confirm)}
                  aria-describedby={fieldErrors.confirm ? 'register-confirm-error' : undefined}
                />
              ))}

              {note && (
                <p className="mono login-note" role="alert">{note}</p>
              )}

              <Button type="submit" className="login-submit" disabled={submitting}>
                {submitting ? 'Creating account…' : 'Create account'}
              </Button>

              <p className="mono dim login-help">
                Already a member? <Link to="/login">Log in</Link>
              </p>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
