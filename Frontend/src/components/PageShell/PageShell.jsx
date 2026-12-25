import { useEffect, useRef } from 'react';
import LandingHeader from '../LandingHeader/LandingHeader';
import Footer from '../Footer/Footer';
import { useCart } from '../../hooks/useCart';
import { useInert } from '../../hooks/useInert';

// The shared chrome (header, footer) for the dashboard and the
// separate shop / details / about pages, so each page file only renders its
// own section. Also handles the bag-is-open inert state and starting at the top.
export default function PageShell({ children }) {
  const { isOpen } = useCart();
  const pageRef = useRef(null);

  // while the bag is open, the page behind it can't be tabbed into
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
