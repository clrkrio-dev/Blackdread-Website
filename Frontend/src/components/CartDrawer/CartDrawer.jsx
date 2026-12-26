import { useEffect, useRef, useState } from 'react';
import Button from '../Button/Button';
import CartLine from '../CartLine/CartLine';
import { useCart } from '../../hooks/useCart';
import { useInert } from '../../hooks/useInert';
import { useScrollLock } from '../../hooks/useScrollLock';
import { FREE_SHIP } from '../../data/site';
import { peso } from '../../utils/format';
import { useAuth } from '../../hooks/useAuth';
import { api } from '../../utils/api';
import { createOrder, createOrderPayment } from '../../services/orders';
import './CartDrawer.css';

export default function CartDrawer() {
  const { items, subtotal, isOpen, closeBag, clearBag, remove } = useCart();
  const { user } = useAuth();
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [placedOrder, setPlacedOrder] = useState('');
  const [storeFees, setStoreFees] = useState({ threshold: FREE_SHIP, fee: 150 });
  const [address, setAddress] = useState({
    recipient: '', phone: '', addressLine: '', barangay: '', city: '', province: '', postalCode: '',
  });
  const [provider, setProvider] = useState('CASH_ON_DELIVERY');
  const [discountCode, setDiscountCode] = useState('');
  const [discountMsg, setDiscountMsg] = useState('');

  // Shipping fees come from store settings (editable by admin/owner).
  useEffect(() => {
    if (!isOpen) return undefined;
    let alive = true;
    api.get('/api/settings/store')
      .then(({ data }) => {
        if (alive && data?.data) {
          setStoreFees({
            threshold: Number(data.data.free_shipping_threshold ?? FREE_SHIP),
            fee: Number(data.data.shipping_fee ?? 150),
          });
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [isOpen]);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- prefill recipient from signed-in user
    if (user?.name) setAddress((a) => (a.recipient ? a : { ...a, recipient: user.name }));
  }, [user]);

  useEffect(() => {
    if (!isOpen) {
      // oxlint-disable-next-line react/set-state-in-effect -- reset transient checkout UI on close
      setPlacedOrder('');
      setCheckoutOpen(false);
      setCheckoutError('');
      setDiscountCode('');
      setDiscountMsg('');
    }
  }, [isOpen]);

  const setField = (key) => (e) => setAddress((a) => ({ ...a, [key]: e.target.value }));

  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setCheckoutError('');
    try {
      // Resolve cart lines (slug + size/color snapshot) to real DB variant IDs.
      const { data } = await api.get('/api/products', { params: { activeOnly: true, limit: 1000 } });
      const normSize = (s) => (s === 'One size' ? 'ONE' : s);
      const byKey = new Map();
      const bySlugSize = new Map();
      const bySlugColor = new Map();
      for (const p of data?.products || []) {
        for (const v of p.variants || []) {
          const size = normSize(v.size);
          byKey.set(`${p.slug}|${size}|${v.color}`, v.id);
          if (!bySlugSize.has(`${p.slug}|${size}`)) bySlugSize.set(`${p.slug}|${size}`, v.id);
          if (!bySlugColor.has(`${p.slug}|${v.color}`)) bySlugColor.set(`${p.slug}|${v.color}`, v.id);
        }
      }
      const orderItems = items.map((item) => {
        const size = normSize(item.size);
        const color = item.cname || '';
        const variantId = byKey.get(`${item.id}|${size}|${color}`)
          || bySlugSize.get(`${item.id}|${size}`)
          || (item.one ? bySlugColor.get(`${item.id}|${color}`) : undefined);
        if (!variantId) throw new Error(`${item.name || item.id} (${item.size}) is no longer available.`);
        return { variantId, quantity: item.qty };
      });

      const order = await createOrder({
        items: orderItems,
        recipient: address.recipient.trim(),
        phone: address.phone.trim(),
        addressLine: address.addressLine.trim(),
        barangay: address.barangay.trim() || null,
        city: address.city.trim(),
        province: address.province.trim(),
        postalCode: address.postalCode.trim(),
        country: 'Philippines',
      });

      // Payment record for the order; the order stands even if this fails.
      try {
        await createOrderPayment(order.id, { provider });
      } catch {
        // payment can be completed later; order is confirmed either way
      }

      if (typeof clearBag === 'function') clearBag();
      else items.forEach((i) => remove(i.key));
      setCheckoutOpen(false);
      setPlacedOrder(order.orderNumber);
    } catch (err) {
      setCheckoutError(err.response?.data?.message || err.message || 'Could not place your order. Try again.');
    } finally {
      setPlacing(false);
    }
  };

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
  const remaining = Math.max(0, storeFees.threshold - subtotal);
  const shipMessage = !hasItems
    ? `Free shipping over ${peso(storeFees.threshold)}`
    : remaining > 0
      ? `${peso(remaining)} away from free shipping`
      : 'Free shipping unlocked';
  const progress = Math.min(100, (subtotal / Math.max(1, storeFees.threshold)) * 100);
  const shippingFee = !hasItems || remaining === 0 ? 0 : storeFees.fee;
  const grandTotal = subtotal + shippingFee;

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
              <div className="sub">
                <span className="mono dim">Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : peso(shippingFee)}</span>
              </div>
              <div className="sub">
                <span className="mono dim">Total</span>
                <strong>{peso(grandTotal)}</strong>
              </div>

              {placedOrder ? (
                <>
                  <p className="note">Order {placedOrder} placed. View it in My Orders.</p>
                  <Button to="/dashboard/customer/orders" onClick={closeBag}>View my orders</Button>
                </>
              ) : !user ? (
                <>
                  <p className="mono dim">Log in to place your order.</p>
                  <Button to="/login" onClick={closeBag}>Log in to checkout</Button>
                </>
              ) : !checkoutOpen ? (
                <Button onClick={() => { setCheckoutOpen(true); setCheckoutError(''); }}>Checkout</Button>
              ) : (
                <form className="checkout-form" onSubmit={placeOrder}>
                  <label className="checkout-field"><span className="mono">Recipient *</span><input required value={address.recipient} onChange={setField('recipient')} /></label>
                  <label className="checkout-field"><span className="mono">Phone *</span><input required value={address.phone} onChange={setField('phone')} /></label>
                  <label className="checkout-field"><span className="mono">Address line *</span><input required value={address.addressLine} onChange={setField('addressLine')} /></label>
                  <label className="checkout-field"><span className="mono">Barangay</span><input value={address.barangay} onChange={setField('barangay')} /></label>
                  <div className="checkout-row">
                    <label className="checkout-field"><span className="mono">City *</span><input required value={address.city} onChange={setField('city')} /></label>
                    <label className="checkout-field"><span className="mono">Postal code *</span><input required value={address.postalCode} onChange={setField('postalCode')} /></label>
                  </div>
                  <label className="checkout-field"><span className="mono">Province *</span><input required value={address.province} onChange={setField('province')} /></label>
                  <label className="checkout-field"><span className="mono">Discount code</span>
                    <input value={discountCode} onChange={(e) => { setDiscountCode(e.target.value); setDiscountMsg(''); }} placeholder="Enter code" />
                  </label>
                  {discountCode.trim() && (
                    <p className="mono dim" style={{ fontSize: '.72rem' }}>
                      {discountMsg || 'Discount codes are not active for this drop yet.'}
                    </p>
                  )}
                  <label className="checkout-field"><span className="mono">Payment</span>
                    <select value={provider} onChange={(e) => setProvider(e.target.value)}>
                      <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
                      <option value="GCASH">GCash</option>
                      <option value="MAYA">Maya</option>
                      <option value="ONLINE_BANKING">Online banking</option>
                    </select>
                  </label>
                  {checkoutError && <p className="note checkout-error" role="alert">{checkoutError}</p>}
                  <Button type="submit" disabled={placing}>{placing ? 'Placing order…' : `Place order · ${peso(grandTotal)}`}</Button>
                  <button type="button" className="mono checkout-cancel" onClick={() => setCheckoutOpen(false)}>Cancel</button>
                </form>
              )}
            </div>
          </>
        ) : (
          <div className="empty">
            {placedOrder ? (
              <>
                <p>Order {placedOrder} placed. Thank you.</p>
                <p className="mono dim" style={{ marginTop: '.5rem' }}>Payment method recorded. You’ll see confirmation in My Orders.</p>
                <Button to="/dashboard/customer/orders" onClick={closeBag}>
                  View my orders
                </Button>
              </>
            ) : (
              <>
                <p>Your bag is empty.</p>
                <Button to="/shop" variant="ghost" onClick={closeBag}>
                  Browse Drop 01
                </Button>
              </>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
