import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User } from 'lucide-react';
import Brand from '../Brand/Brand';
import { NAV } from '../../data/site';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { profilePathForRole } from '../../utils/roles';
import './LandingHeader.css';

// The landing page's top bar, laid out like a fashion storefront header:
// Explore on the left (opens the site menu), the wordmark centered, and
// Account / Bag icon actions on the right.
//
// Pages can replace the default site menu by passing `menuGroups`:
//   [{ label: 'MAIN MENU', items: [{ label, to, end?, action? }] }]
// Dashboard layouts pass their panel menu here so it lives inside the
// Explore sidebar instead of a permanent side column. Items with
// `action: 'logout'` render as a logout button.
export default function LandingHeader({ menuKicker = 'Menu', menuGroups = null }) {
  const { count, openBag } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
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

  const closeMenu = () => {
    setMenuOpen(false);
    exploreRef.current?.focus();
  };

  const onLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate('/login', { replace: true });
  };

  // Every navigation sidebar uses the same format (as on the customer
  // dashboard): a MAIN MENU group with plain label items (no path text).
  const defaultGroups = [
    {
      label: 'MAIN MENU',
      items: [
        ...NAV.filter((item) => !(item.href === '/login' && user)).map((item) => ({
          label: item.label,
          to: item.href,
        })),
        ...(user
          ? [
              { label: 'Dashboard', to: '/home' },
              { label: 'Logout', action: 'logout' },
            ]
          : []),
      ],
    },
  ];
  const groups = menuGroups || defaultGroups;

  const renderMenuItem = (item) => {
    if (item.action === 'logout') {
      return (
        <button key={item.label} type="button" className="landing-menu-item landing-menu-logout" onClick={onLogout}>
          <span>{item.label}</span>
        </button>
      );
    }
    if (item.action === 'openBag') {
      return (
        <button
          key={item.label}
          type="button"
          className="landing-menu-item"
          onClick={() => {
            setMenuOpen(false);
            openBag();
          }}
        >
          <span>{item.label}</span>
        </button>
      );
    }
    const to = item.to || item.href;
    return (
      <NavLink
        key={`${to}-${item.label}`}
        to={to}
        end={item.end}
        className={({ isActive }) => `landing-menu-item${isActive ? ' active' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <span>{item.label}</span>
      </NavLink>
    );
  };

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
          <Link className="landing-action" to={user ? profilePathForRole(user.role) : '/login'} aria-label={user ? 'Account, profile' : 'Account, log in'}>
            <User size={22} strokeWidth={1.5} aria-hidden="true" />
            <span>{user ? 'Account' : 'Account'}</span>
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
        <>
          <button type="button" className="landing-menu-backdrop" aria-label="Close menu" onClick={closeMenu} />
          <nav id="landing-explore-menu" className="landing-menu open" aria-label="Main">
            <div className="landing-menu-head">
              <p className="mono landing-menu-kicker">{menuKicker}</p>
              <button type="button" className="landing-menu-close mono" onClick={closeMenu} aria-label="Close menu">
                Close
              </button>
            </div>
            <div className="landing-menu-in">
              {groups.map((group, groupIndex) => (
                <div className="landing-menu-group" key={group.label || `group-${groupIndex}`}>
                  {group.label && <p className="mono landing-menu-group-label">{group.label}</p>}
                  {group.items.map(renderMenuItem)}
                </div>
              ))}
            </div>
            {user && (
              <p className="mono landing-menu-user">
                {user.name} · {user.role}
              </p>
            )}
          </nav>
        </>
      )}
    </header>
  );
}
