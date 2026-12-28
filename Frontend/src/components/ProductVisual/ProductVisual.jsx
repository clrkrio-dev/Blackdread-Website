import Garment from '../Garment/Garment';
import './ProductVisual.css';

export default function ProductVisual({ product }) {
  if (product.image) {
    return (
      <img
        className="product-img"
        src={product.image}
        alt={`${product.name}, ${product.cname}`}
        loading="lazy"
      />
    );
  }
  return <Garment product={product} />;
}
