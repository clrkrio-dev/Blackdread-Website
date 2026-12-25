import Button from '../Button/Button';
import LogoMark from '../LogoMark/LogoMark';
import { BRAND } from '../../data/site';
import './LandingHero.css';

// The landing page hero. Same layout and type as the dashboard Hero;
// its buttons lead into the site (/home) and the separate shop page (/shop).
export default function LandingHero() {
  return (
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
            <Button to="/shop" variant="ghost">Shop Drop 01</Button>
          </div>
        </div>
        <div className="landing-art">
          <LogoMark variant="full" className="landing-mark" />
        </div>
      </div>
    </section>
  );
}
