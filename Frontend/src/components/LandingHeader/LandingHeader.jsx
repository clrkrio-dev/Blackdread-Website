import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User } from 'lucide-react';
import Brand from '../Brand/Brand';
import { NAV } from '../../data/site';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import './LandingHeader.css';

// The landing page's top bar, laid out like a fashion storefront header:
// Explore on the left (opens the site menu), the wordmark centered, and
// Account / Bag icon actions on the right.
export default function LandingHeader() {
  const { count, openBag } = useCart();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const exploreRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        exploreRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="landing-bar">
      <div className="wrap landing-bar-in">
        <button
          ref={exploreRef}
          type="button"
          className="landing-action landing-explore"
          aria-expanded={menuOpen}
          aria-controls="landing-explore-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Search size={22} strokeWidth={1.5} aria-hidden="true" />
          <span>Explore</span>
        </button>

        <Brand />

        <div className="landing-actions">
          <Link className="landing-action" to="/login" aria-label="Account, log in">
            <User size={22} strokeWidth={1.5} aria-hidden="true" />
            <span>Account</span>
          </Link>
          <button
            type="button"
            className="landing-action"
            onClick={openBag}
            aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag size={22} strokeWidth={1.5} aria-hidden="true" />
            <span>Bag{count > 0 ? ` ${count}` : ''}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="landing-explore-menu" className="landing-menu" aria-label="Main">
          <div className="wrap landing-menu-in">
            {[...NAV, user
              ? { label: 'Enter the site', href: '/home' }
              : { label: 'Create account', href: '/register' }].map((link) => (
              <Link key={link.href} to={link.href} onClick={() => setMenuOpen(false)}>
                <span>{link.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
