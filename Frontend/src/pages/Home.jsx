import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageShell from '../components/PageShell/PageShell';
import Hero from '../components/Hero/Hero';
import Marquee from '../components/Marquee/Marquee';
import Shop from '../components/Shop/Shop';
import Details from '../components/Details/Details';
import About from '../components/About/About';

// The main dashboard (/home): every section on one page. Shop, Details and
// About also have their own separate pages (/shop, /details, /about) built
// from the same section components.
export default function Home() {
  const { hash } = useLocation();

  // arriving from the landing page (for example /home#shop) should land on that
  // section; coming in without a hash always starts at the top. PageShell's
  // own scroll-to-top runs first (child effects run before parent effects).
  useEffect(() => {
    if (!hash) return undefined;
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    return undefined;
  }, [hash]);

  return (
    <PageShell>
      <Hero />
      <Marquee />
      <Shop />
      <Details />
      <About />
    </PageShell>
  );
}
