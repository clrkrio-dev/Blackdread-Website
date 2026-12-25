import Garment from '../Garment/Garment';
import './ProductVisual.css';

// What stands in for a product photo: the real image if the product has one, otherwise the drawing.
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
