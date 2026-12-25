import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterBar from '../FilterBar/FilterBar';
import ProductCard from '../ProductCard/ProductCard';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import './Shop.css';

export default function Shop() {
  const [params] = useSearchParams();
  const catParam = params.get('cat');
  // category tiles on the landing page link here as /shop?cat=Hoodies; once the
  // visitor picks a filter themselves, their pick wins over the URL value
  const [picked, setPicked] = useState(null);
  const category = picked ?? (CATEGORIES.includes(catParam) ? catParam : 'All');

  const visible = useMemo(
    () => PRODUCTS.filter((p) => category === 'All' || p.cat === category),
    [category],
  );

  return (
    <section className="sec" id="shop">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h-xl fuzz">Shop</h2>
          <p className="mono sec-meta">{visible.length} pieces / Drop 01</p>
        </div>
        <FilterBar categories={CATEGORIES} value={category} onChange={setPicked} />
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
