import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import ProductVisual from '../../components/ProductVisual/ProductVisual';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { CUSTOMER_MENU } from '../../utils/roles';
import { api } from '../../utils/api';
import { peso } from '../../utils/format';
import { SIZES } from '../../data/products';
import '../../components/ProductCard/ProductCard.css';
import '../../components/Shop/Shop.css';

// Coupon codes for the current drop.
const COUPONS = {
  BLACKDREAD: { percent: 10 },
};

const SIZE_OPTIONS = (item) => (item.one ? ['One size'] : SIZES);

export default function CustomerCart() {
  const { items, subtotal, increment, decrement, remove, addItem } = useCart();
  const { user } = useAuth();
  const [couponInput, setCouponInput] = useState('');
  const [applied, setApplied] = useState(null);
  const [couponMsg, setCouponMsg] = useState('');
  const [ship, setShip] = useState({ threshold: 3500, fee: 150 });

  // Store shipping settings (editable by admin/owner).
  useEffect(() => {
    let alive = true;
    api.get('/api/settings/store')
      .then(({ data }) => {
        if (alive && data?.data) {
          setShip({
            threshold: Number(data.data.free_shipping_threshold ?? 3500),
            fee: Number(data.data.shipping_fee ?? 150),
          });
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Distinct color options per cart line id.
  const colorsById = useMemo(() => {
    const map = {};
    for (const item of items) {
      if (!map[item.id]) map[item.id] = new Set();
      map[item.id].add(item.cname || 'Standard');
    }
    return map;
  }, [items]);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (COUPONS[code]) {
      setApplied({ code, percent: COUPONS[code].percent });
      setCouponMsg(`Code ${code} applied — ${COUPONS[code].percent}% off.`);
    } else {
      setApplied(null);
      setCouponMsg('Unknown code. Try BLACKDREAD.');
    }
  };

  const discount = applied ? Math.round(subtotal * (applied.percent / 100) * 100) / 100 : 0;
  const remainingToFreeShip = Math.max(0, ship.threshold - subtotal);
  const shippingFee = items.length === 0 || remainingToFreeShip <= 0 ? 0 : ship.fee;
  const total = subtotal - discount + shippingFee;

  // Change a line's size: remove it and re-add with the new size.
  const changeSize = (item, nextSize) => {
    if (nextSize === item.size || nextSize === 'One size') return;
    remove(item.key);
    addItem({ ...item, one: nextSize === 'One size' }, nextSize);
  };

  // Change a line's color: remove it and re-add with the new color label.
  const changeColor = (item, nextColor) => {
    if (!nextColor || nextColor === (item.cname || 'Standard')) return;
    remove(item.key);
    addItem({ ...item, cname: nextColor }, item.size);
  };

  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="Cart" subtitle="Review your bag, update quantities and lines, apply a coupon, and check out." menu={CUSTOMER_MENU}>
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <div>
            <h2 className="admin-panel-title">Your bag</h2>
            <p className="admin-panel-text">{items.length} line(s) · {items.reduce((n, i) => n + i.qty, 0)} item(s)</p>
          </div>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>Continue shopping →</Link>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="admin-panel" style={{ textAlign: 'center', padding: '3rem 1.25rem' }}>
          <h3 className="admin-panel-title">Your bag is empty</h3>
          <p className="admin-panel-text" style={{ marginTop: '.5rem' }}>Add pieces from the shop and they will appear here.</p>
          <p style={{ marginTop: '1rem' }}><Link to="/dashboard/customer/shop" className="mono">Start shopping →</Link></p>
        </div>
      ) : (
        <>
          <div className="grid" style={{ marginTop: '1rem' }}>
            {items.map((item) => {
              const lineTotal = Number(item.price || 0) * item.qty;
              const sizeOptions = SIZE_OPTIONS(item);
              const colorOptions = Array.from(colorsById[item.id] || [item.cname || 'Standard']);
              return (
                <article key={item.key} className="card" style={{ border: '1px solid var(--line)', background: 'var(--panel)' }}>
                  <div style={{ padding: '.75rem' }}>
                    <div style={{ display: 'flex', gap: '.75rem', alignItems: 'center' }}>
                      <div style={{ width: 64, height: 64, flex: '0 0 64px' }}>
                        <ProductVisual product={item} />
                      </div>
                      <div>
                        <h3 className="pname" style={{ margin: 0 }}>{item.name}</h3>
                        <p className="mono dim" style={{ margin: '.3rem 0 0', fontSize: '.72rem' }}>Color: {item.cname || 'Standard'}</p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center', marginTop: '.75rem', flexWrap: 'wrap' }}>
                      <div className="qty" aria-label={`Quantity for ${item.name}`}>
                        <button type="button" onClick={() => decrement(item.key)} aria-label={`One less ${item.name}`}>&minus;</button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => increment(item.key)} aria-label={`One more ${item.name}`}>+</button>
                      </div>
                      <label className="mono" style={{ fontSize: '.72rem', display: 'grid', gap: '.25rem' }}>
                        Size
                        <select
                          value={item.size}
                          onChange={(e) => changeSize(item, e.target.value)}
                          style={{ background: 'var(--bg)', color: 'inherit', border: '1px solid var(--line)', padding: '.4rem' }}
                        >
                          {sizeOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </label>
                      <label className="mono" style={{ fontSize: '.72rem', display: 'grid', gap: '.25rem' }}>
                        Color
                        <select
                          value={item.cname || 'Standard'}
                          onChange={(e) => changeColor(item, e.target.value)}
                          style={{ background: 'var(--bg)', color: 'inherit', border: '1px solid var(--line)', padding: '.4rem' }}
                        >
                          {colorOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </label>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '.9rem' }}>
                      <p className="price" style={{ margin: 0 }}>{peso(lineTotal)}</p>
                      <button type="button" className="mono" style={{ background: 'none', border: '1px solid var(--line)', padding: '.55rem .8rem', cursor: 'pointer' }} onClick={() => remove(item.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="admin-panel" style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
              <div>
                <h2 className="admin-panel-title">Order summary</h2>
                <p className="admin-panel-text">Subtotal, discount, shipping, and total.</p>
              </div>
              <div style={{ display: 'flex', gap: '.6rem', alignItems: 'end', flexWrap: 'wrap' }}>
                <label className="mono" style={{ display: 'grid', gap: '.35rem', fontSize: '.72rem', flex: '1 1 180px' }}>
                  Coupon code
                  <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="e.g. BLACKDREAD" />
                </label>
                <button type="button" className="admin-action-btn" onClick={applyCoupon}>Apply</button>
              </div>
            </div>
            {couponMsg && <p className="admin-note" style={{ marginTop: '1rem' }}>{couponMsg}</p>}
            {applied && <p className="admin-note admin-note-ok" style={{ marginTop: '0.5rem' }}>Applied: {applied.code}</p>}
            <div style={{ marginTop: '1rem' }}>
              <div className="sub" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <span className="mono dim">Subtotal</span>
                <strong>{peso(subtotal)}</strong>
              </div>
              <div className="sub" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <span className="mono dim">Discount {applied ? `(${applied.percent}%)` : ''}</span>
                <span>{discount > 0 ? `-${peso(discount)}` : '—'}</span>
              </div>
              <div className="sub" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <span className="mono dim">Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : peso(shippingFee)}</span>
              </div>
              <div className="sub" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '.5rem' }}>
                <span>Total</span>
                <strong>{peso(total)}</strong>
              </div>
              {!user && <p className="mono dim" style={{ marginTop: '.75rem', fontSize: '.72rem' }}>Log in to place your order.</p>}
            </div>
          </div>
        </>
      )}
    </RoleSectionPage>
  );
}
