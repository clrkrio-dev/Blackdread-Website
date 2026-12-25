import Button from '../Button/Button';
import './LandingManifesto.css';

// The brand highlight on the landing page: the manifesto from the About
// section, set huge over the ghost logo, with a way into the full about page.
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
