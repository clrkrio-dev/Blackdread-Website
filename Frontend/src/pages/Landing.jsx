import { useEffect, useRef } from 'react';
import LandingHeader from '../components/LandingHeader/LandingHeader';
import LandingHero from '../components/LandingHero/LandingHero';
import LandingHighlights from '../components/LandingHighlights/LandingHighlights';
import Marquee from '../components/Marquee/Marquee';
import LandingCategories from '../components/LandingCategories/LandingCategories';
import LandingManifesto from '../components/LandingManifesto/LandingManifesto';
import LandingFooter from '../components/LandingFooter/LandingFooter';
import { useCart } from '../hooks/useCart';
import { useInert } from '../hooks/useInert';

// The landing page (/), laid out like a fashion storefront: full-bleed hero
// banners, a benefits strip, shop-by-category tiles, and the manifesto. It
// only composes the landing pieces; each one lives in its own file under
// components/, built from the site's own components, products and tokens.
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
      <LandingHeader />
      <main>
        <LandingHero />
        <LandingHighlights />
        <Marquee />
        <LandingCategories />
        <LandingManifesto />
      </main>
      <LandingFooter />
    </div>
  );
}
