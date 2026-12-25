import Brand from '../Brand/Brand';
import { NAV } from '../../data/site';
import { useCart } from '../../hooks/useCart';
import './Header.css';

export default function Header() {
  const { count, openBag } = useCart();

  return (
    <header className="bar">
      <div className="wrap bar-in">
        <Brand />
        <nav className="nav" aria-label="Main">
          {NAV.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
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
