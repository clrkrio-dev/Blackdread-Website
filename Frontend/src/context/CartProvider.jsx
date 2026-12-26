import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { CartContext } from './CartContext';
import { cartReducer, hydrateCart } from './cartReducer';
import { getProduct } from '../data/products';
import { readJSON, writeJSON } from '../utils/storage';

const STORAGE_KEY = 'blackdread-bag-v1';

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, () => hydrateCart(readJSON(STORAGE_KEY, [])));
  const [isOpen, setIsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  // keep the bag between visits (store snapshot so cart works for DB-backed products too)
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

  const addItem = useCallback((productOrId, size) => {
    const product = typeof productOrId === 'object' && productOrId
      ? productOrId
      : (() => { try { return getProduct(productOrId); } catch { return null; } })();
    const id = typeof productOrId === 'object' && productOrId ? productOrId.id : productOrId;
    if (!id) return;
    dispatch({ type: 'add', id, size, product });
    const name = product?.name || id;
    setAnnouncement(`${name}, ${product?.cname || size}, added to bag`);
    setIsOpen(true);
  }, []);

  const increment = useCallback((key) => dispatch({ type: 'increment', key }), []);
  const decrement = useCallback((key) => dispatch({ type: 'decrement', key }), []);
  const remove = useCallback((key) => dispatch({ type: 'remove', key }), []);
  const clearBag = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + Number(i.price || 0) * i.qty, 0);
    return { items, count, subtotal, isOpen, announcement, addItem, increment, decrement, remove, clearBag, openBag, closeBag };
  }, [items, isOpen, announcement, addItem, increment, decrement, remove, clearBag, openBag, closeBag]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
