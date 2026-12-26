import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import ProductVisual from '../../components/ProductVisual/ProductVisual';
import { useAuth } from '../../hooks/useAuth';
import { CUSTOMER_MENU } from '../../utils/roles';
import { fetchCatalog } from '../../services/catalog';
import { peso } from '../../utils/format';

// Customer Homepage: featured collections, new arrivals, best sellers, promos.
export default function CustomerDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let alive = true;
    fetchCatalog({ activeOnly: true }).then((list) => { if (alive) setProducts(Array.isArray(list) ? list : []); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const featured = products.filter((p) => p.flag).slice(0, 4);
  const newArrivals = products.slice(0, 4);
  const bestSellers = [...products].sort((a, b) => Number(b.price) - Number(a.price)).slice(0, 4);
  const collections = Array.from(new Set(products.map((p) => p.cat).filter(Boolean)));

  const ProductRow = ({ items }) => (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th></th></tr></thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>
                <div style={{ display: 'flex', gap: '.75rem', alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, flex: '0 0 44px' }}><ProductVisual product={p} /></div>
                  <div>{p.name}<span className="mono admin-cell-sub">{p.cname}</span></div>
                </div>
              </td>
              <td>{p.cat}</td>
              <td>{peso(p.price)}</td>
              <td><Link to={`/dashboard/customer/shop?cat=${encodeURIComponent(p.cat || '')}`} className="mono" style={{ fontSize: '.75rem' }}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="Home"
      subtitle="Featured collections, new arrivals, and best sellers."
      menu={CUSTOMER_MENU}
    >
      <div className="admin-panel" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'end', flexWrap: 'wrap' }}>
        <div>
          <p className="mono admin-eyebrow">BLACKDREAD / DROP 01</p>
          <h2 className="admin-panel-title" style={{ marginTop: '.35rem' }}>Wear the darkness.</h2>
          <p className="admin-panel-text">Welcome{user?.name ? `, ${user.name}` : ''}. Shop the latest drop — limited pieces, no restocks.</p>
        </div>
        <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.8rem' }}>Shop now →</Link>
      </div>

      <div className="admin-panel">
        <p className="mono admin-eyebrow">PROMOTION</p>
        <h2 className="admin-panel-title" style={{ marginTop: '.35rem' }}>Free shipping over ₱3,500</h2>
        <p className="admin-panel-text">Build your fit. Orders over ₱3,500 ship free. Limited Drop 01 stock.</p>
      </div>

      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h2 className="admin-panel-title">Featured collections</h2>
          <Link to="/dashboard/customer/categories" className="mono" style={{ fontSize: '.75rem' }}>All categories →</Link>
        </div>
        {collections.length === 0 ? <p className="admin-panel-text">No collections yet.</p> : (
          <ul className="admin-list">
            {collections.map((cat) => (
              <li key={cat}>
                <Link to={`/dashboard/customer/shop?cat=${encodeURIComponent(cat)}`}><strong>{cat}</strong></Link>
                <span className="admin-panel-text"> — {products.filter((p) => p.cat === cat).length} piece(s)</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h2 className="admin-panel-title">New arrivals</h2>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>View all →</Link>
        </div>
        {newArrivals.length ? <ProductRow items={newArrivals} /> : <p className="admin-panel-text">No products yet.</p>}
      </div>

      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h2 className="admin-panel-title">Best sellers</h2>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>Shop →</Link>
        </div>
        {(featured.length ? featured : bestSellers).length ? <ProductRow items={featured.length ? featured : bestSellers} /> : <p className="admin-panel-text">No products yet.</p>}
      </div>
    </RoleDashboard>
  );
}
