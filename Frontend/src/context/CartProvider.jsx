import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { CartContext } from './CartContext';
import { cartReducer, hydrateCart } from './cartReducer';
import { getProduct } from '../data/products';
import { readJSON, writeJSON } from '../utils/storage';

const STORAGE_KEY = 'blackdread-bag-v1';

const COUPONS = {
  BLACKDREAD: { percent: 10 },
};

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, () => hydrateCart(readJSON(STORAGE_KEY, [])));
  const [isOpen, setIsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    writeJSON(
      STORAGE_KEY,
      items.map(({ id, size, qty, name, price, cat, cname, one, image, type, color, ink, print, productId }) => ({
        id, size, qty, name, price, cat, cname, one, image, type, color, ink, print, productId,
      })),
    );
  }, [items]);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((productOrId, size, options = {}) => {
    const product = typeof productOrId === 'object' && productOrId
      ? productOrId
      : (() => { try { return getProduct(productOrId); } catch { return null; } })();
    const id = typeof productOrId === 'object' && productOrId ? productOrId.id : productOrId;
    if (!id) return;
    dispatch({ type: 'add', id, size, product });
    if (options.silent) return;
    const name = product?.name || id;
    setAnnouncement(`${name}, ${product?.cname || size}, added to bag`);
    setIsOpen(true);
  }, []);

  const applyCoupon = useCallback((raw) => {
    const code = String(raw || '').trim().toUpperCase();
    if (!code) {
      setCoupon(null);
      return '';
    }
    const found = COUPONS[code];
    if (!found) {
      setCoupon(null);
      return 'Unknown code. Try BLACKDREAD.';
    }
    setCoupon({ code, percent: found.percent });
    return `Code ${code} applied — ${found.percent}% off.`;
  }, []);

  const increment = useCallback((key) => dispatch({ type: 'increment', key }), []);
  const decrement = useCallback((key) => dispatch({ type: 'decrement', key }), []);
  const remove = useCallback((key) => dispatch({ type: 'remove', key }), []);
  const clearBag = useCallback(() => {
    dispatch({ type: 'clear' });
    setCoupon(null);
  }, []);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + Number(i.price || 0) * i.qty, 0);
    const discountAmount = coupon && subtotal > 0 ? Math.round(subtotal * coupon.percent) / 100 : 0;
    return { items, count, subtotal, discountAmount, coupon, applyCoupon, isOpen, announcement, addItem, increment, decrement, remove, clearBag, openBag, closeBag };
  }, [items, coupon, applyCoupon, isOpen, announcement, addItem, increment, decrement, remove, clearBag, openBag, closeBag]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
