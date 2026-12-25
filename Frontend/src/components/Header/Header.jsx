import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../Brand/Brand';
import { NAV } from '../../data/site';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import './Header.css';

export default function Header() {
  const { count, openBag } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const onLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  const menuLinks = [
    ...NAV.filter((l) => !(l.href === '/login' && user)),
    user ? { label: 'Log out', href: '/logout', action: onLogout } : { label: 'Create account', href: '/register' },
  ];

  return (
    <header className="bar">
      <div className="wrap bar-in">
        <Brand />
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          Menu
        </button>
        <nav className="nav" aria-label="Main">
          {NAV.map((link) =>
            link.href === '/login' && user ? (
              <button key={link.href} type="button" className="nav-logout" onClick={onLogout}>
                Log out
              </button>
            ) : (
              <Link key={link.href} to={link.href}>
                {link.label}
              </Link>
            ),
          )}
        </nav>
        <button
          type="button"
          className="cart-btn"
          onClick={openBag}
          aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
        >
          Bag <b>{count}</b>
        </button>
      </div>

      {menuOpen && (
        <>
          <button type="button" className="site-menu-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <nav id="site-menu" className="site-menu open" aria-label="Site menu">
            <div className="site-menu-head">
              <p className="mono site-menu-kicker">Menu</p>
              <button type="button" className="mono site-menu-close" onClick={() => setMenuOpen(false)}>Close</button>
            </div>
            <div className="site-menu-in">
              {menuLinks.map((link) => (
                link.action ? (
                  <button key={link.label} type="button" className="site-menu-link" onClick={link.action}>
                    <span>{link.label}</span><span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <Link key={link.href} to={link.href} className="site-menu-link" onClick={() => setMenuOpen(false)}>
                    <span>{link.label}</span><span aria-hidden="true">→</span>
                  </Link>
                )
              ))}
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
