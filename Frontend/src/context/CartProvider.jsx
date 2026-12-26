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

  // keep the bag between visits
  useEffect(() => {
    writeJSON(
      STORAGE_KEY,
      items.map(({ id, size, qty }) => ({ id, size, qty })),
    );
  }, [items]);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((id, size) => {
    dispatch({ type: 'add', id, size });
    const product = getProduct(id);
    setAnnouncement(`${product.name}, ${product.cname}, added to bag`);
    setIsOpen(true);
  }, []);

  const increment = useCallback((key) => dispatch({ type: 'increment', key }), []);
  const decrement = useCallback((key) => dispatch({ type: 'decrement', key }), []);
  const remove = useCallback((key) => dispatch({ type: 'remove', key }), []);
  const clearBag = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + getProduct(i.id).price * i.qty, 0);
    return { items, count, subtotal, isOpen, announcement, addItem, increment, decrement, remove, clearBag, openBag, closeBag };
  }, [items, isOpen, announcement, addItem, increment, decrement, remove, clearBag, openBag, closeBag]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
