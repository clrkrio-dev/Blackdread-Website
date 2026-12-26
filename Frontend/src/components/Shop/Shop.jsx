import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterBar from '../FilterBar/FilterBar';
import ProductCard from '../ProductCard/ProductCard';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import { fetchCatalog } from '../../services/catalog';
import './Shop.css';

export default function Shop({ embedded = false }) {
  const [params] = useSearchParams();
  const catParam = params.get('cat');
  // category tiles on the landing page link here as /shop?cat=Hoodies; once the
  // visitor picks a filter themselves, their pick wins over the URL value
  const [picked, setPicked] = useState(null);
  const [products, setProducts] = useState(PRODUCTS);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    let alive = true;
    fetchCatalog().then((list) => { if (alive) setProducts(list); });
    return () => { alive = false; };
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.cat).filter(Boolean)));
    return ['All', ...cats];
  }, [products]);

  const category = picked ?? ((categories.includes(catParam) ? catParam : null) ?? (CATEGORIES.includes(catParam) ? catParam : 'All'));

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => category === 'All' || p.cat === category);
    if (q) {
      list = list.filter((p) =>
        [p.name, p.cat, p.note, p.cname].some((v) => String(v || '').toLowerCase().includes(q)),
      );
    }
    if (sort === 'price-asc') list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === 'price-desc') list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === 'name') list = [...list].sort((a, b) => String(a.name).localeCompare(String(b.name)));
    return list;
  }, [products, category, query, sort]);

  const content = (
    <>
      {!embedded && (
        <div className="sec-head">
          <h2 className="h-xl fuzz">Shop</h2>
          <p className="mono sec-meta">{visible.length} pieces / Drop 01</p>
        </div>
      )}
      <div className="shop-controls" style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', alignItems: 'end', marginBottom: '1rem' }}>
        <label className="mono" style={{ display: 'grid', gap: '.35rem', fontSize: '.72rem', flex: '1 1 220px' }}>
          Search
          <input
            className="admin-input"
            type="search"
            placeholder="Search clothing..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
        </label>
        <label className="mono" style={{ display: 'grid', gap: '.35rem', fontSize: '.72rem', width: '220px' }}>
          Sort by
          <select className="admin-input" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
      <FilterBar categories={categories} value={category} onChange={setPicked} />
      {embedded && <p className="mono sec-meta" style={{ marginBottom: '1rem' }}>{visible.length} pieces / Drop 01</p>}
      <div className="grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {visible.length === 0 && <p className="mono dim" style={{ marginTop: '1rem' }}>No products match your search.</p>}
    </>
  );

  if (embedded) return <div className="shop-embedded">{content}</div>;

  return (
    <section className="sec" id="shop">
      <div className="wrap">
        {content}
      </div>
    </section>
  );
}
