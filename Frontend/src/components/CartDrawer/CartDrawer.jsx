import { useEffect, useRef, useState } from 'react';
import Button from '../Button/Button';
import CartLine from '../CartLine/CartLine';
import { useCart } from '../../hooks/useCart';
import { useInert } from '../../hooks/useInert';
import { useScrollLock } from '../../hooks/useScrollLock';
import { FREE_SHIP } from '../../data/site';
import { peso } from '../../utils/format';
import './CartDrawer.css';

export default function CartDrawer() {
  const { items, subtotal, isOpen, closeBag } = useCart();
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  // the "checkout is not open" note is tied to the bag contents when shown;
  // any bag change replaces `items`, which hides it again without an effect
  const [noteItems, setNoteItems] = useState(null);
  const showNote = noteItems !== null && noteItems === items;

  useInert(drawerRef, !isOpen); // a closed drawer can't be tabbed into
  useScrollLock(isOpen);

  // when the bag opens: move focus into it, close on Escape, and give focus back on close
  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeBag();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      opener?.focus?.();
    };
  }, [isOpen, closeBag]);

  const hasItems = items.length > 0;
  const remaining = Math.max(0, FREE_SHIP - subtotal);
  const shipMessage = !hasItems
    ? `Free shipping over ${peso(FREE_SHIP)}`
    : remaining > 0
      ? `${peso(remaining)} away from free shipping`
      : 'Free shipping unlocked';
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100);

  return (
    <>
      <div className={`scrim${isOpen ? ' open' : ''}`} onClick={closeBag} aria-hidden="true" />

      <aside
        ref={drawerRef}
        className={`drawer${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerTitle"
        aria-hidden={!isOpen}
      >
        <div className="d-head">
          <h2 id="drawerTitle">Your bag</h2>
          <button ref={closeRef} type="button" className="d-close" onClick={closeBag}>
            Close
          </button>
        </div>

        <div className="ship">
          <p className="mono">{shipMessage}</p>
          <div className="meter" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        {hasItems ? (
          <>
            <ul className="lines">
              {items.map((item) => (
                <CartLine key={item.key} item={item} />
              ))}
            </ul>
            <div className="d-foot">
              <div className="sub">
                <span className="mono dim">Subtotal</span>
                <strong>{peso(subtotal)}</strong>
              </div>
              <p className="mono dim">Shipping and taxes are added at checkout.</p>
              <Button onClick={() => setNoteItems(items)}>Checkout</Button>
              {showNote && (
                <p className="note">Online checkout is not open yet. Nothing has been ordered or charged.</p>
              )}
            </div>
          </>
        ) : (
          <div className="empty">
            <p>Your bag is empty.</p>
            <Button href="#shop" variant="ghost" onClick={closeBag}>
              Browse Drop 01
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
