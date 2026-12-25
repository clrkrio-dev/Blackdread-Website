import { useMemo, useState } from 'react';
import FilterBar from '../FilterBar/FilterBar';
import ProductCard from '../ProductCard/ProductCard';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import './Shop.css';

export default function Shop() {
  const [category, setCategory] = useState('All');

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
        <FilterBar categories={CATEGORIES} value={category} onChange={setCategory} />
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
