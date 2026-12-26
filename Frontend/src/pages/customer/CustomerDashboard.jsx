import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import ProductVisual from '../../components/ProductVisual/ProductVisual';
import { useAuth } from '../../hooks/useAuth';
import { CUSTOMER_MENU } from '../../utils/roles';
import { fetchCatalog } from '../../services/catalog';
import { peso } from '../../utils/format';
import '../../components/ProductCard/ProductCard.css';
import '../../components/Shop/Shop.css';

const REVIEWS = [
  { name: 'A. Santos', rating: 5, text: 'Quality is heavy and the fit is clean. Worth it.' },
  { name: 'M. Reyes', rating: 5, text: 'Fast delivery and the print looks even better in person.' },
  { name: 'J. Cruz', rating: 4, text: 'Solid hoodie. Will order another color.' },
];

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchCatalog({ activeOnly: true }).then((list) => { if (alive) setProducts(Array.isArray(list) ? list : []); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const newArrivals = products.slice(0, 4);
  const bestSellers = products.filter((p) => p.flag).slice(0, 4);
  const bestSellerList = bestSellers.length ? bestSellers : [...products].slice(0, 4);
  const categories = Array.from(new Set(products.map((p) => p.cat).filter(Boolean)));
  const featuredCollection = products.slice(0, 3);

  const onSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  const ProductGrid = ({ items }) => (
    <div className="grid" style={{ marginTop: '1rem' }}>
      {items.map((p) => (
        <article key={p.id} className="card" style={{ border: '1px solid var(--line)', background: 'var(--panel)' }}>
          <Link className="stage" to={`/product/${p.id}`} aria-label={`View ${p.name}`} style={{ display: 'block' }}>
            <ProductVisual product={p} />
          </Link>
          <div className="info">
            <div className="row">
              <h3 className="pname"><Link to={`/product/${p.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{p.name}</Link></h3>
              <p className="price">{peso(p.price)}</p>
            </div>
            <p className="mono meta">{p.cname} / {p.cat}</p>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="Home"
      subtitle="Shop the latest Blackdread drop."
      menu={CUSTOMER_MENU}
    >
      {/* Announcement Bar */}
      <div className="admin-panel" style={{ padding: '.85rem 1rem', textAlign: 'center', background: 'var(--ink)', color: 'var(--bg)' }}>
        <p className="mono" style={{ fontSize: '.72rem', letterSpacing: '.1em', textTransform: 'uppercase', margin: 0 }}>
          Free shipping over ₱3,500 · Drop 01 now live · Limited pieces, no restocks
        </p>
      </div>

      {/* Hero Banner */}
      <div className="admin-panel" style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', alignItems: 'center' }}>
        <div>
          <p className="mono admin-eyebrow">BLACKDREAD / DROP 01</p>
          <h2 className="h-xl fuzz" style={{ marginTop: '.4rem', marginBottom: '.8rem' }}>WEAR THE DARKNESS.</h2>
          <p className="admin-panel-text" style={{ marginBottom: '1.25rem' }}>
            Welcome{user?.name ? `, ${user.name}` : ''}. Built for the night. Heavyweight fits, limited drops.
          </p>
          <Link
            to="/dashboard/customer/shop"
            className="mono"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '.6rem', fontSize: '.76rem', padding: '.9rem 1.3rem', border: '1px solid var(--ink)', background: 'var(--ink)', color: 'var(--bg)', textDecoration: 'none', letterSpacing: '.1em', textTransform: 'uppercase' }}
          >
            Shop now <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div style={{ border: '1px solid var(--line)', background: '#0a0a0a', minHeight: 260, display: 'grid', placeItems: 'center', padding: '1rem' }}>
          {products[0] ? <div style={{ width: '100%', maxWidth: 320 }}><ProductVisual product={products[0]} /></div> : <p className="mono dim">Drop 01</p>}
        </div>
      </div>

      {/* Featured Categories */}
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h2 className="admin-panel-title">Featured categories</h2>
          <Link to="/dashboard/customer/categories" className="mono" style={{ fontSize: '.75rem' }}>All categories →</Link>
        </div>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginTop: '1rem' }}>
          {(categories.length ? categories : ['Men', 'Women', 'Accessories']).map((cat) => (
            <Link
              key={cat}
              to={`/dashboard/customer/shop?cat=${encodeURIComponent(cat)}`}
              style={{ border: '1px solid var(--line)', background: 'var(--bg)', padding: '1.25rem', textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
              <p className="mono" style={{ fontSize: '.68rem', color: 'var(--dim)', marginBottom: '.5rem' }}>CATEGORY</p>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{cat}</h3>
              <p className="mono" style={{ fontSize: '.72rem', marginTop: '.6rem', color: 'var(--dim)' }}>
                {products.filter((p) => p.cat === cat).length || 0} piece(s)
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h2 className="admin-panel-title">New arrivals</h2>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>View all →</Link>
        </div>
        {newArrivals.length ? <ProductGrid items={newArrivals} /> : <p className="admin-panel-text">No products yet.</p>}
      </div>

      {/* Best Sellers */}
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <h2 className="admin-panel-title">Best sellers</h2>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>Shop →</Link>
        </div>
        {bestSellerList.length ? <ProductGrid items={bestSellerList} /> : <p className="admin-panel-text">No products yet.</p>}
      </div>

      {/* Featured Collection */}
      <div className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <div>
            <p className="mono admin-eyebrow">FEATURED COLLECTION</p>
            <h2 className="admin-panel-title" style={{ marginTop: '.35rem' }}>Drop 01 — The First Release</h2>
            <p className="admin-panel-text">A limited streetwear release. Heavyweight fabrics, dark palette, no restocks.</p>
          </div>
          <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.75rem' }}>Shop collection →</Link>
        </div>
        {featuredCollection.length ? <ProductGrid items={featuredCollection} /> : <p className="admin-panel-text">Collection coming soon.</p>}
      </div>

      {/* Promotional Banner */}
      <div className="admin-panel" style={{ borderColor: 'var(--ink)', display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <p className="mono admin-eyebrow">SPECIAL OFFER</p>
          <h2 className="admin-panel-title" style={{ marginTop: '.35rem' }}>Free shipping on orders over ₱3,500</h2>
          <p className="admin-panel-text">Add more pieces to your bag and unlock free delivery.</p>
        </div>
        <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.76rem', textDecoration: 'underline' }}>Shop the drop</Link>
      </div>

      {/* Customer Reviews */}
      <div className="admin-panel">
        <h2 className="admin-panel-title">Customer reviews</h2>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginTop: '1rem' }}>
          {REVIEWS.map((r) => (
            <div key={r.name} style={{ border: '1px solid var(--line)', padding: '1rem', background: 'var(--bg)' }}>
              <p className="mono" style={{ fontSize: '.75rem', marginBottom: '.5rem' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
              <p style={{ marginBottom: '.75rem' }}>"{r.text}"</p>
              <p className="mono" style={{ fontSize: '.72rem', color: 'var(--dim)' }}>{r.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="admin-panel">
        <h2 className="admin-panel-title">Newsletter</h2>
        <p className="admin-panel-text">Get drop alerts, new arrivals, and exclusive offers.</p>
        {subscribed ? (
          <p className="admin-note admin-note-ok" style={{ marginTop: '1rem' }}>Thanks — {email} is subscribed.</p>
        ) : (
          <form onSubmit={onSubscribe} style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginTop: '1rem', alignItems: 'end' }}>
            <label className="mono" style={{ display: 'grid', gap: '.35rem', fontSize: '.72rem', flex: '1 1 240px' }}>
              Email address
              <input className="admin-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </label>
            <button type="submit" className="admin-action-btn">Subscribe</button>
          </form>
        )}
      </div>
    </RoleDashboard>
  );
}
