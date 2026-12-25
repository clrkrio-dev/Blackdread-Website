import ProductVisual from '../ProductVisual/ProductVisual';
import { useCart } from '../../hooks/useCart';
import { getProduct } from '../../data/products';
import { peso } from '../../utils/format';
import './CartLine.css';

// One product in one size inside the bag.
export default function CartLine({ item }) {
  const { increment, decrement, remove } = useCart();
  const product = getProduct(item.id);
  const sizeLabel = product.one ? 'One size' : item.size;

  return (
    <li className="line">
      <div className="thumb">
        <ProductVisual product={product} />
      </div>

      <div className="ld">
        <h3 className="pname">{product.name}</h3>
        <p className="mono dim">
          {product.cname} / {sizeLabel}
        </p>
        <div className="qty">
          <button type="button" onClick={() => decrement(item.key)} aria-label={`One less ${product.name}`}>
            &minus;
          </button>
          <span>{item.qty}</span>
          <button type="button" onClick={() => increment(item.key)} aria-label={`One more ${product.name}`}>
            +
          </button>
        </div>
      </div>

      <div className="lr">
        <p className="price">{peso(product.price * item.qty)}</p>
        <button
          type="button"
          className="link"
          onClick={() => remove(item.key)}
          aria-label={`Remove ${product.name}, ${product.cname}, ${sizeLabel}`}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
