import ProductVisual from '../ProductVisual/ProductVisual';
import { useCart } from '../../hooks/useCart';
import { peso } from '../../utils/format';
import './CartLine.css';

// One product in one size inside the bag.
export default function CartLine({ item }) {
  const { increment, decrement, remove } = useCart();
  // Cart items carry a product snapshot (supports DB-backed catalog items).
  const product = item;
  const sizeLabel = product.one ? 'One size' : item.size;
  const colorName = product.cname || product.cat || 'Item';

  return (
    <li className="line">
      <div className="thumb">
        <ProductVisual product={product} />
      </div>

      <div className="ld">
        <h3 className="pname">{product.name}</h3>
        <p className="mono dim">
          {colorName} / {sizeLabel}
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
        <p className="price">{peso(Number(product.price || 0) * item.qty)}</p>
        <button
          type="button"
          className="link"
          onClick={() => remove(item.key)}
          aria-label={`Remove ${product.name}, ${colorName}, ${sizeLabel}`}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
