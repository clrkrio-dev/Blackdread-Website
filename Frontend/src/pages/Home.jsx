import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Notice from '../components/Notice/Notice';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Marquee from '../components/Marquee/Marquee';
import Shop from '../components/Shop/Shop';
import Details from '../components/Details/Details';
import About from '../components/About/About';
import Footer from '../components/Footer/Footer';
import { useCart } from '../hooks/useCart';
import { useInert } from '../hooks/useInert';

export default function Home() {
  const { isOpen } = useCart();
  const pageRef = useRef(null);
  const { hash } = useLocation();

  // arriving from the landing page (for example /home#shop) should land on that
  // section; coming in without a hash always starts at the top
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    return undefined;
  }, [hash]);

  // while the bag is open, the page behind it can't be tabbed into
  useInert(pageRef, isOpen);

  return (
    <div id="app" ref={pageRef}>
      <Notice />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Shop />
        <Details />
        <About />
      </main>
      <Footer />
    </div>
  );
}
