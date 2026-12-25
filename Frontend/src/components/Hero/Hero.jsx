import Button from '../Button/Button';
import LogoMark from '../LogoMark/LogoMark';
import { BRAND } from '../../data/site';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="mono kicker">Drop 01 / Now live</p>
          <h1 className="vh">{BRAND.name}</h1>
          <p className="hero-line" aria-label={BRAND.tagline}>
            Made to<br />intimidate
          </p>
          <p className="mono hero-sub">Est. {BRAND.est} / Heavyweight streetwear</p>
          <div className="hero-cta">
            <Button href="#shop">Shop Drop 01</Button>
            <Button href="#about" variant="ghost">About</Button>
          </div>
        </div>
        <div className="hero-art">
          <LogoMark variant="full" className="hero-mark" />
        </div>
      </div>
    </section>
  );
}
