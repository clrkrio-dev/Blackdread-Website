import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import ProductVisual from '../ProductVisual/ProductVisual';
import SizePicker from '../SizePicker/SizePicker';
import { useCart } from '../../hooks/useCart';
import { SIZES } from '../../data/products';
import { peso } from '../../utils/format';
import './ProductCard.css';

const ONE_SIZE = 'One size';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const sizes = product.one ? [ONE_SIZE] : SIZES;

  const [size, setSize] = useState(product.one ? ONE_SIZE : null);
  const [needSize, setNeedSize] = useState(false);
  const [shakeKey, setShakeKey] = useState(0); // changing it replays the "pick a size" nudge

  const chooseSize = (next) => {
    setSize(next);
    setNeedSize(false);
  };

  const addToBag = () => {
    if (product.inStock === false) return;
    if (!size) {
      setNeedSize(true);
      setShakeKey((k) => k + 1);
      return;
    }
    addItem(product, size);
  };

  return (
    <article className="card">
      <Link className="stage" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
        <ProductVisual product={product} />
        {product.flag && <span className="flag">{product.flag}</span>}
      </Link>

      <div className="info">
        <div className="row">
          <h3 className="pname"><Link to={`/product/${product.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{product.name}</Link></h3>
          <p className="price">{peso(product.price)}</p>
        </div>
        <p className="mono meta">
          {product.cname} / {product.note}
        </p>

        <SizePicker
          key={shakeKey}
          sizes={sizes}
          value={size}
          onChange={chooseSize}
          needed={needSize}
          label={`Size for ${product.name}, ${product.cname}`}
        />

        <Button className="add" onClick={addToBag} disabled={product.inStock === false}>
          {product.inStock === false ? 'Out of stock' : 'Add to bag'}
        </Button>
        <p className="mono pmsg" aria-live="polite">
          {needSize ? 'Choose a size first' : product.inStock === false ? 'Currently unavailable' : ''}
        </p>
      </div>
    </article>
  );
}
