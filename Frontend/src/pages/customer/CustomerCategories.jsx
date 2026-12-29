import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import ProductVisual from '../../components/ProductVisual/ProductVisual';
import { fetchCatalog } from '../../services/catalog';
import { CUSTOMER_MENU } from '../../utils/roles';
import { peso } from '../../utils/format';
import '../../components/ProductCard/ProductCard.css';
import '../../components/Shop/Shop.css';

const CATEGORY_GROUPS = [
  {
    name: 'Men',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    subcategories: ['Shirts', 'Pants', 'Hoodies', 'Jackets'],
    matchCats: ['Tees', 'Pants', 'Hoodies', 'Jackets', 'Outerwear'],
  },
  {
    name: 'Women',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    subcategories: ['Tops', 'Dresses', 'Pants', 'Jackets'],
    matchCats: ['Tees', 'Tops', 'Dresses', 'Pants', 'Jackets', 'Outerwear'],
  },
  {
    name: 'Unisex',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80',
    subcategories: ['Oversized Tees', 'Hoodies'],
    matchCats: ['Tees', 'Hoodies', 'Headwear'],
  },
];

function productsForGroup(products, group) {
  const matched = products.filter((p) => group.matchCats.includes(p.cat));
  return (matched.length ? matched : products).slice(0, 3);
}

export default function CustomerCategories() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let alive = true;
    fetchCatalog({ activeOnly: true }).then((list) => { if (alive) setProducts(Array.isArray(list) ? list : []); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const realCats = useMemo(() => Array.from(new Set(products.map((p) => p.cat).filter(Boolean))), [products]);

  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="Categories"
      subtitle="Browse collections by category and find your fit."
      menu={CUSTOMER_MENU}
    >
      <div className="admin-panel">
        <p className="mono admin-eyebrow">BROWSE BY CATEGORY</p>
        <h2 className="admin-panel-title" style={{ marginTop: '.35rem' }}>Find your style</h2>
        <p className="admin-panel-text">Explore Men, Women, and Unisex collections. Select a category or subcategory to open the shop.</p>
      </div>

      {CATEGORY_GROUPS.map((group) => {
        const featured = productsForGroup(products, group);
        return (
          <section key={group.name} className="admin-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', minHeight: 320 }}>
              <div style={{ position: 'relative', minHeight: 320, background: '#111' }}>
                <img
                  src={group.image}
                  alt={`${group.name} category`}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.05)' }}
                  loading="lazy"
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,.72), rgba(0,0,0,.18))' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem', color: '#fff' }}>
                  <p className="mono" style={{ fontSize: '.72rem', letterSpacing: '.12em', marginBottom: '.5rem', opacity: .85 }}>COLLECTION</p>
                  <h2 style={{ margin: 0, fontSize: 'clamp(2rem, 4vw, 3.4rem)', lineHeight: 1 }}>{group.name}</h2>
                  <div style={{ marginTop: '1rem' }}>
                    <Link
                      to={realCats.find((c) => group.matchCats.includes(c)) ? `/dashboard/customer/shop?cat=${encodeURIComponent(realCats.find((c) => group.matchCats.includes(c)))}` : '/dashboard/customer/shop'}
                      className="mono"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', padding: '.8rem 1.1rem', border: '1px solid #fff', color: '#fff', textDecoration: 'none', fontSize: '.74rem', letterSpacing: '.08em', textTransform: 'uppercase' }}
                    >
                      Browse collection <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div style={{ padding: '1.25rem' }}>
                <p className="mono admin-eyebrow">SUBCATEGORIES</p>
                <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginTop: '.85rem', marginBottom: '1.25rem' }}>
                  {group.subcategories.map((sub) => {
                    const real = realCats.find((c) => c.toLowerCase() === sub.toLowerCase() || (sub === 'Oversized Tees' && c === 'Tees') || (sub === 'Shirts' && c === 'Tees') || (sub === 'Tops' && c === 'Tees'));
                    const to = real
                      ? `/dashboard/customer/shop?cat=${encodeURIComponent(real)}`
                      : '/dashboard/customer/shop';
                    return (
                      <Link
                        key={sub}
                        to={to}
                        className="mono"
                        style={{ padding: '.55rem .8rem', border: '1px solid var(--line)', textDecoration: 'none', color: 'inherit', fontSize: '.72rem' }}
                        title={real ? `Browse ${real}` : `Browse ${sub}`}
                      >
                        {sub}
                      </Link>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <h3 className="admin-panel-title">Featured products</h3>
                  <Link to="/dashboard/customer/shop" className="mono" style={{ fontSize: '.72rem' }}>View shop →</Link>
                </div>

                {featured.length === 0 ? (
                  <p className="admin-panel-text" style={{ marginTop: '.75rem' }}>No products available yet.</p>
                ) : (
                  <div style={{ display: 'grid', gap: '.9rem', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', marginTop: '1rem' }}>
                    {featured.map((p) => (
                      <Link key={p.id} to={`/dashboard/customer/product/${p.id}`} style={{ textDecoration: 'none', color: 'inherit', border: '1px solid var(--line)', background: 'var(--bg)' }}>
                        <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', background: '#111' }}>
                          <ProductVisual product={p} />
                        </div>
                        <div style={{ padding: '.75rem' }}>
                          <p style={{ margin: 0, fontSize: '.92rem' }}>{p.name}</p>
                          <p className="mono" style={{ margin: '.3rem 0 0', fontSize: '.7rem', color: 'var(--dim)' }}>{peso(p.price)}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </RoleDashboard>
  );
}
