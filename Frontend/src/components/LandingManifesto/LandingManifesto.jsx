import Button from '../Button/Button';
import './LandingManifesto.css';

export default function LandingManifesto() {
  return (
    <section className="landing-manifesto">
      <div className="landing-ghost mask-full" aria-hidden="true" />
      <div className="wrap landing-manifesto-in">
        <h2 className="landing-manifesto-line">
          Made to be worn loud.<br />
          <span>Nothing here is made to blend in.</span>
        </h2>
        <p className="landing-manifesto-text">
          BLACKDREAD is a clothing label started in 2026. Dark colours, heavy cotton,
          and graphics that look sprayed on a wall at night.
        </p>
        <div>
          <Button to="/about" variant="ghost">About BLACKDREAD</Button>
        </div>
      </div>
    </section>
  );
}
