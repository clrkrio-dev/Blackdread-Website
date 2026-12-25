import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageShell from '../components/PageShell/PageShell';
import Hero from '../components/Hero/Hero';
import Marquee from '../components/Marquee/Marquee';
import Shop from '../components/Shop/Shop';
import Details from '../components/Details/Details';
import About from '../components/About/About';

// Customer dashboard: the main shopping experience.
export default function CustomerDashboard() {
  const { hash } = useLocation();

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
