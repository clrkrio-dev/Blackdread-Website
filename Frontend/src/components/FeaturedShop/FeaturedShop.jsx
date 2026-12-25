import Button from '../Button/Button';
import ProductCard from '../ProductCard/ProductCard';
import { getProduct } from '../../data/products';
import './FeaturedShop.css';

// One piece from different parts of Drop 01, as a preview of the shop.
// The full shop lives on its own page (/shop, see pages/Shop.jsx).
const FEATURED_IDS = ['tee-logo-blk', 'hood-blk', 'cap-blk'];

export default function FeaturedShop() {
  const featured = FEATURED_IDS.map(getProduct).filter(Boolean);

  return (
    <section className="sec" id="shop">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h-xl fuzz">Drop 01</h2>
          <p className="mono featured-meta">Preview / {featured.length} pieces</p>
        </div>
        <div className="featured-products">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="featured-all">
          <Button to="/shop" variant="ghost">View all of Drop 01</Button>
        </div>
      </div>
    </section>
  );
}
