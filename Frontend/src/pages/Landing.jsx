import { useEffect, useRef } from 'react';
import Notice from '../components/Notice/Notice';
import LandingHeader from '../components/LandingHeader/LandingHeader';
import LandingHero from '../components/LandingHero/LandingHero';
import Marquee from '../components/Marquee/Marquee';
import FeaturedShop from '../components/FeaturedShop/FeaturedShop';
import LandingFooter from '../components/LandingFooter/LandingFooter';
import { useCart } from '../hooks/useCart';
import { useInert } from '../hooks/useInert';

// The landing page (/). It only composes the landing pieces — each one lives
// in its own file under components/ (LandingHeader, LandingHero, FeaturedShop,
// LandingFooter), styled to align with the main dashboard it leads into.
export default function Landing() {
  const { isOpen } = useCart();
  const pageRef = useRef(null);

  // while the bag is open, the page behind it can't be tabbed into
  useInert(pageRef, isOpen);

  // always start at the top, even when arriving from another page via Back
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" ref={pageRef}>
      <Notice />
      <LandingHeader />
      <main>
        <LandingHero />
        <Marquee />
        <FeaturedShop />
      </main>
      <LandingFooter />
    </div>
  );
}
