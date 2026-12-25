import Brand from '../Brand/Brand';
import { BRAND } from '../../data/site';
import './LandingFooter.css';

// The landing page footer, aligned with the dashboard Footer.
export default function LandingFooter() {
  return (
    <footer className="landing-foot">
      <div className="wrap">
        <div className="landing-foot-top">
          <Brand />
        </div>
        <div className="landing-foot-bot mono">
          <span>&copy; {BRAND.est} {BRAND.name}</span>
          <span>
            {BRAND.tagline} / Est. {BRAND.est}
          </span>
        </div>
      </div>
    </footer>
  );
}
