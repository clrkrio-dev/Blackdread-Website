import { Link } from 'react-router-dom';
import Brand from '../Brand/Brand';
import { NAV } from '../../data/site';
import { useCart } from '../../hooks/useCart';
import './LandingHeader.css';

// The landing page's top bar. Same layout and values as the dashboard Header,
// but its links go to the separate shop / details / about pages.
export default function LandingHeader() {
  const { count, openBag } = useCart();

  return (
    <header className="landing-bar">
      <div className="wrap landing-bar-in">
        <Brand />
        <nav className="landing-nav" aria-label="Main">
          {NAV.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="landing-cart-btn"
          onClick={openBag}
          aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
        >
          Bag <b>{count}</b>
        </button>
      </div>
    </header>
  );
}
