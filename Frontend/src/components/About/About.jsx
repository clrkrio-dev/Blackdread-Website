import Button from '../Button/Button';
import './About.css';

export default function About() {
  return (
    <section className="sec about" id="about">
      <div className="ghost-logo mask-full" aria-hidden="true" />
      <div className="wrap about-grid">
        <h2 className="h-xl fuzz">
          Made to<br />intimidate
        </h2>
        <div className="about-copy">
          <p>
            BLACKDREAD is a clothing label started in 2026. Dark colours, heavy cotton, and graphics that look sprayed on a
            wall at night.
          </p>
          <p className="dim">Everything is cut to be worn loud and worn long. Nothing here is made to blend in.</p>
          <div>
            <Button href="#shop">Shop Drop 01</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
