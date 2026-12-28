import { useEffect, useRef } from 'react';
import LandingHeader from '../../components/LandingHeader/LandingHeader';
import LandingHero from '../../components/LandingHero/LandingHero';
import LandingHighlights from '../../components/LandingHighlights/LandingHighlights';
import Marquee from '../../components/Marquee/Marquee';
import LandingCategories from '../../components/LandingCategories/LandingCategories';
import LandingManifesto from '../../components/LandingManifesto/LandingManifesto';
import Footer from '../../components/Footer/Footer';
import { useCart } from '../../hooks/useCart';
import { useInert } from '../../hooks/useInert';

export default function Landing() {
  const { isOpen } = useCart();
  const pageRef = useRef(null);

  useInert(pageRef, isOpen);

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
      <Footer />
    </div>
  );
}
