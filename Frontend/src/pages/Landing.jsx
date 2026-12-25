import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Notice from '../components/Notice/Notice';
import Marquee from '../components/Marquee/Marquee';
import Brand from '../components/Brand/Brand';
import LogoMark from '../components/LogoMark/LogoMark';
import Button from '../components/Button/Button';
import ProductCard from '../components/ProductCard/ProductCard';
import { BRAND } from '../data/site';
import { getProduct } from '../data/products';
import { useCart } from '../hooks/useCart';
import { useInert } from '../hooks/useInert';
import './Landing.css';

// One piece from different parts of Drop 01, as a preview of the shop.
const FEATURED_IDS = ['tee-logo-blk', 'hood-blk', 'cap-blk'];

// The landing page. It deliberately reuses the dashboard's components (Notice,
// Marquee, Brand, Button, ProductCard) and its tokens/layout in Landing.css,
// so the front door looks and aligns exactly like the main site it leads into.
export default function Landing() {
  const { count, openBag, isOpen } = useCart();
  const pageRef = useRef(null);

  // while the bag is open, the page behind it can't be tabbed into (same as Home)
  useInert(pageRef, isOpen);

  // always start at the top, even when arriving from the dashboard via Back
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featured = FEATURED_IDS.map(getProduct).filter(Boolean);

  return (
    <div id="top" className="landing" ref={pageRef}>
      <Notice />

      <header className="landing-bar">
        <div className="wrap landing-bar-in">
          <Brand />
          <nav className="landing-nav" aria-label="Main">
            <Link to="/home#shop">Shop</Link>
            <Link to="/home#details">Details</Link>
            <Link to="/home#about">About</Link>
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

      <main>
        <section className="landing-hero">
          <div className="wrap landing-grid">
            <div className="landing-copy">
              <p className="mono landing-kicker">Drop 01 / Now live</p>
              <h1 className="vh">{BRAND.name}</h1>
              <p className="landing-line" aria-label={BRAND.tagline}>
                Made to<br />intimidate
              </p>
              <p className="mono landing-sub">Est. {BRAND.est} / Heavyweight streetwear</p>
              <p className="landing-text">
                Small-batch tees, hoodies, shorts and caps — heavyweight cotton, boxy cuts
                and prints with real weight. This is the front door; the shop is inside.
              </p>
              <div className="landing-cta">
                <Button to="/home">Enter the site</Button>
                <Button to="/home#shop" variant="ghost">Shop Drop 01</Button>
              </div>
            </div>
            <div className="landing-art">
              <LogoMark variant="full" className="landing-mark" />
            </div>
          </div>
        </section>

        <Marquee />

        <section className="sec" id="shop">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="h-xl fuzz">Drop 01</h2>
              <p className="mono landing-meta">Preview / {featured.length} pieces</p>
            </div>
            <div className="landing-products">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="landing-all">
              <Button to="/home#shop" variant="ghost">View all of Drop 01</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-foot">
        <div className="wrap">
          <div className="landing-foot-top">
            <Brand />
            <nav className="landing-foot-nav" aria-label="Footer">
              <Link to="/home#shop">Shop</Link>
              <Link to="/home#details">Details</Link>
              <Link to="/home#about">About</Link>
              <Link to="/home">Enter the site</Link>
            </nav>
          </div>
          <div className="landing-foot-bot mono">
            <span>&copy; {BRAND.est} {BRAND.name}</span>
            <span>
              {BRAND.tagline} / Est. {BRAND.est}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
