import { useCallback, useEffect, useRef, useState } from 'react';
import Button from '../Button/Button';
import LogoMark from '../LogoMark/LogoMark';
import ProductVisual from '../ProductVisual/ProductVisual';
import { BRAND, FREE_SHIP } from '../../data/site';
import { PRODUCTS, getProduct } from '../../data/products';
import { peso } from '../../utils/format';
import { useAuth } from '../../hooks/useAuth';
import './LandingHero.css';

const STARTS_AT = Math.min(...PRODUCTS.map((p) => p.price));
const HOODIE = getProduct('hood-blk');

// Full-bleed campaign banners, like a fashion storefront hero slider: one big
// message and one big Shop now button per slide. Auto-advance pauses on
// hover/focus and never runs with reduced motion. Scrolling works like the
// reference site's vertical slider: wheel / trackpad / touch swipes step
// through the slides, and scrolling is released to the page at the edges.
const SLIDES = [
  {
    kicker: 'Drop 01 / Now live',
    title: (
      <>
        Made to<br />intimidate
      </>
    ),
    sub: `Starts at ${peso(STARTS_AT)} / Heavyweight streetwear`,
    primary: { label: 'Shop now', to: '/shop' },
    ghost: { label: 'Enter the site', to: '/home' },
  },
  {
    kicker: 'Limited / Heavyweight fleece',
    title: (
      <>
        Dread<br />Hoodie
      </>
    ),
    sub: `${HOODIE.name}, ${HOODIE.cname} / ${peso(HOODIE.price)}`,
    primary: { label: 'Shop the hoodie', to: '/shop' },
  },
  {
    kicker: 'Free shipping',
    title: (
      <>
        Free<br />shipping
      </>
    ),
    sub: `On orders over ${peso(FREE_SHIP)} / Drop 01`,
    primary: { label: 'Enter the site', to: '/home' },
  },
];

export default function LandingHero() {
  const { user } = useAuth();
  // the dashboard (/home) is login-only: guests get Create account instead
  // of an Enter the site button that would bounce them to /login
  const enter = user
    ? { label: 'Enter the site', to: '/home' }
    : { label: 'Create account', to: '/register' };
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );
  const heroRef = useRef(null);
  const indexRef = useRef(0);
  const cooldownRef = useRef(0);

  const goTo = useCallback((next) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
    indexRef.current = clamped;
    setIndex(clamped);
  }, []);

  // one step per gesture, with a short cooldown so a single scroll flick
  // doesn't skip slides; returns false at the edges so the page can scroll
  const step = useCallback(
    (dir) => {
      const now = Date.now();
      if (now - cooldownRef.current < 450) return false;
      const next = indexRef.current + dir;
      if (next < 0 || next >= SLIDES.length) return false;
      cooldownRef.current = now;
      goTo(next);
      return true;
    },
    [goTo],
  );

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const id = setInterval(() => goTo((indexRef.current + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, [paused, reduceMotion, goTo]);

  // wheel/touch control needs native non-passive listeners so a step can
  // stop the page from scrolling (React's wheel listeners are passive)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;

    const onWheel = (e) => {
      if (e.deltaY === 0) return;
      if (step(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    };
    el.addEventListener('wheel', onWheel, { passive: false });

    let startY = null;
    const onTouchStart = (e) => {
      startY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (startY === null) return;
      const dy = startY - e.touches[0].clientY;
      if (Math.abs(dy) < 8) return;
      if (step(dy > 0 ? 1 : -1)) {
        e.preventDefault();
        startY = e.touches[0].clientY;
      }
    };
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });

    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
    };
  }, [step]);

  return (
    <section
      ref={heroRef}
      className="landing-hero"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h1 className="vh">{BRAND.name}</h1>
      <div className="landing-hero-ghost mask-full" aria-hidden="true" />

      {SLIDES.map((slide, i) => {
        const isActive = i === index;
        const primary = i === SLIDES.length - 1 ? enter : slide.primary;
        const ghost = i === 0 ? enter : slide.ghost;
        return (
          <article
            key={slide.kicker}
            className={`landing-slide${isActive ? ' active' : ''}`}
            aria-hidden={!isActive}
            inert={!isActive}
          >
            <div className="wrap landing-slide-grid">
              <div className="landing-copy">
                <p className="mono landing-kicker">{slide.kicker}</p>
                <p className="landing-line">{slide.title}</p>
                <p className="mono landing-sub">{slide.sub}</p>
                <div className="landing-cta">
                  <Button to={primary.to}>{primary.label}</Button>
                  {ghost && (
                    <Button to={ghost.to} variant="ghost">{ghost.label}</Button>
                  )}
                </div>
              </div>
              <div className="landing-art" aria-hidden="true">
                {i === SLIDES.length - 1 ? (
                  <LogoMark variant="letters" className="landing-mark landing-mark-letters" />
                ) : i === 0 ? (
                  <LogoMark variant="full" className="landing-mark" />
                ) : (
                  <div className="landing-slide-stage">
                    <ProductVisual product={HOODIE} />
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}

      <div className="wrap landing-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.kicker}
            type="button"
            className={`landing-dot${i === index ? ' active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  );
}
