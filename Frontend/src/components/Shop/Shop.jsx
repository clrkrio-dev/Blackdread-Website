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

  const visible = useMemo(
    () => products.filter((p) => category === 'All' || p.cat === category),
    [products, category],
  );

  const content = (
    <>
      {!embedded && (
        <div className="sec-head">
          <h2 className="h-xl fuzz">Shop</h2>
          <p className="mono sec-meta">{visible.length} pieces / Drop 01</p>
        </div>
      )}
      <FilterBar categories={categories} value={category} onChange={setPicked} />
      {embedded && <p className="mono sec-meta" style={{ marginBottom: '1rem' }}>{visible.length} pieces / Drop 01</p>}
      <div className="grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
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
