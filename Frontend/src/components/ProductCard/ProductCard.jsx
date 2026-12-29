import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import ProductVisual from '../ProductVisual/ProductVisual';
import SizePicker from '../SizePicker/SizePicker';
import { useCart } from '../../hooks/useCart';
import { SIZES } from '../../data/products';
import { peso } from '../../utils/format';
import { readWishlist, toggleWishlist } from '../../utils/wishlist';
import './ProductCard.css';

const ONE_SIZE = 'One size';

export default function ProductCard({ product, productPathBase = '/product' }) {
  const { addItem } = useCart();
  const sizes = product.one ? [ONE_SIZE] : SIZES;

  const [size, setSize] = useState(product.one ? ONE_SIZE : null);
  const [needSize, setNeedSize] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [saved, setSaved] = useState(() => readWishlist().some((x) => x.id === product.id));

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

  const onToggleWishlist = () => {
    const res = toggleWishlist(product);
    setSaved(res.saved);
  };

  return (
    <article className="card">
      <Link className="stage" to={`${productPathBase}/${product.id}`} aria-label={`View ${product.name}`}>
        <ProductVisual product={product} />
        {product.flag && <span className="flag">{product.flag}</span>}
      </Link>

      <div className="info">
        <div className="row">
          <h3 className="pname"><Link to={`${productPathBase}/${product.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{product.name}</Link></h3>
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
        <button
          type="button"
          className="mono"
          onClick={onToggleWishlist}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          style={{ marginTop: '.55rem', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '.72rem', textDecoration: 'underline', color: 'inherit' }}
        >
          {saved ? 'Saved to wishlist' : 'Save to wishlist'}
        </button>
        <p className="mono pmsg" aria-live="polite">
          {needSize ? 'Choose a size first' : product.inStock === false ? 'Currently unavailable' : ''}
        </p>
      </div>
    </article>
  );
}
