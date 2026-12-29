import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import ProductVisual from '../../components/ProductVisual/ProductVisual';
import { useCart } from '../../hooks/useCart';
import { CUSTOMER_MENU } from '../../utils/roles';
import { fetchCatalog } from '../../services/catalog';
import { readWishlist, writeWishlist } from '../../utils/wishlist';
import { peso } from '../../utils/format';
import '../../components/ProductCard/ProductCard.css';
import '../../components/Shop/Shop.css';

export default function CustomerWishlist() {
  const { addItem } = useCart();
  const [items, setItems] = useState(() => readWishlist());
  const [stockMap, setStockMap] = useState({});

  useEffect(() => {
    let alive = true;
    fetchCatalog({ activeOnly: false }).then((list) => {
      if (!alive) return;
      const map = {};
      for (const p of list || []) map[p.id] = p.inStock !== false;
      setStockMap(map);
    }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const remove = (id) => {
    const next = items.filter((x) => x.id !== id);
    setItems(next);
    writeWishlist(next);
  };

  const moveToCart = (product) => {
    if (stockMap[product.id] === false) return;
    addItem(product, product.one ? 'One size' : 'M');
    remove(product.id);
  };

  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="Wishlist" subtitle="Save pieces you want to come back to." menu={CUSTOMER_MENU}>
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <div>
            <h2 className="admin-panel-title">My wishlist</h2>
            <p className="admin-panel-text">{items.length} saved product{items.length === 1 ? '' : 's'}</p>
          </div>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>Browse shop →</Link>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="admin-panel" style={{ textAlign: 'center', padding: '3rem 1.25rem' }}>
          <div style={{ width: 88, height: 88, borderRadius: '50%', border: '1px solid var(--line)', display: 'grid', placeItems: 'center', margin: '0 auto 1rem', color: 'var(--dim)' }} aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 21s-6.7-4.35-9.33-7.02A5.5 5.5 0 0 1 10.45 6.2L12 7.76l1.55-1.56a5.5 5.5 0 0 1 7.78 7.78C18.7 16.65 12 21 12 21Z" />
            </svg>
          </div>
          <h2 className="admin-panel-title">Your wishlist is empty</h2>
          <p className="admin-panel-text" style={{ marginTop: '.5rem' }}>Save products you like and move them to your bag when you’re ready.</p>
          <p style={{ marginTop: '1rem' }}><Link to="/dashboard/customer/shop" className="mono">Start shopping →</Link></p>
        </div>
      ) : (
        <div className="grid" style={{ marginTop: '1rem' }}>
          {items.map((p) => {
            const inStock = stockMap[p.id] !== false;
            return (
              <article key={p.id} className="card" style={{ border: '1px solid var(--line)', background: 'var(--panel)' }}>
                <Link className="stage" to={`/dashboard/customer/product/${p.id}`} aria-label={`View ${p.name}`} style={{ display: 'block' }}>
                  <ProductVisual product={p} />
                </Link>
                <div className="info">
                  <div className="row">
                    <h3 className="pname"><Link to={`/dashboard/customer/product/${p.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{p.name}</Link></h3>
                    <p className="price">{peso(p.price)}</p>
                  </div>
                  <p className="mono meta">{p.cname || p.cat}</p>
                  <p className="mono" style={{ fontSize: '.72rem', marginTop: '.5rem', color: inStock ? 'inherit' : '#b45a5a' }}>
                    {inStock ? 'In stock' : 'Out of stock'}
                  </p>
                  <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginTop: '.9rem' }}>
                    <button type="button" className="admin-action-btn" onClick={() => moveToCart(p)} disabled={!inStock}>
                      {inStock ? 'Move to cart' : 'Unavailable'}
                    </button>
                    <button type="button" className="mono" style={{ background: 'none', border: '1px solid var(--line)', padding: '.7rem .9rem', cursor: 'pointer' }} onClick={() => remove(p.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </RoleSectionPage>
  );
}
