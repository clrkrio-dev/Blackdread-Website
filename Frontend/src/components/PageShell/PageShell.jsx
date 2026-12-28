import { useEffect, useRef } from 'react';
import LandingHeader from '../LandingHeader/LandingHeader';
import Footer from '../Footer/Footer';
import { useCart } from '../../hooks/useCart';
import { useInert } from '../../hooks/useInert';

export default function PageShell({ children }) {
  const { isOpen } = useCart();
  const pageRef = useRef(null);

  useInert(pageRef, isOpen);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="top" ref={pageRef}>
      <LandingHeader />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
