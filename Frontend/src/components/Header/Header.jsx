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

  const onLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="bar">
      <div className="wrap bar-in">
        <Brand />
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
    </header>
  );
}
