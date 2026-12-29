import { PRODUCTS } from '../../data/products';
import './ProductVisual.css';

const THUMB_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p.image]).filter(([, img]) => img));

export default function ProductVisual({ product }) {
  const image = product.image || THUMB_BY_ID.get(product.id) || '';
  if (image) {
    return (
      <img
        className="product-img"
        src={image}
        alt={`${product.name}, ${product.cname || ''}`}
        loading="lazy"
      />
    );
  }
  return (
    <div className="product-ph" aria-hidden="true">
      <span className="mono">{product.name}</span>
    </div>
  );
}
