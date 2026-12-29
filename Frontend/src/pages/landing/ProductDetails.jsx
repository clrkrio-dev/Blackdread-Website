import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageShell from '../../components/PageShell/PageShell';
import ProductViewer from '../../components/ProductViewer/ProductViewer';
import Button from '../../components/Button/Button';
import SizePicker from '../../components/SizePicker/SizePicker';
import { useCart } from '../../hooks/useCart';
import { fetchCatalog } from '../../services/catalog';
import { SIZES } from '../../data/products';
import { peso } from '../../utils/format';
import { readWishlist, toggleWishlist } from '../../utils/wishlist';

const ONE_SIZE = 'One size';

export default function ProductDetailsPage({ bare = false }) {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState(null);
  const [needSize, setNeedSize] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchCatalog({ activeOnly: false }).then((list) => {
      if (!alive) return;
      const found = (list || []).find((p) => p.id === slug);
      setProduct(found || null);
      setSize(found?.one ? ONE_SIZE : null);
      setSaved(found ? readWishlist().some((x) => x.id === found.id) : false);
      setLoading(false);
    }).catch(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [slug]);

  if (loading) {
    const node = <section className="sec"><div className="wrap"><p className="mono dim">Loading product...</p></div></section>;
    return bare ? node : <PageShell>{node}</PageShell>;
  }
  if (!product) {
    const node = <section className="sec"><div className="wrap"><p className="mono dim">Product not found.</p></div></section>;
    return bare ? node : <PageShell>{node}</PageShell>;
  }

  const sizes = product.one ? [ONE_SIZE] : SIZES;
  const handleViewerSelect = (next) => {
    setProduct(next);
    setSize(next.one ? ONE_SIZE : null);
    setNeedSize(false);
    setSaved(readWishlist().some((x) => x.id === next.id));
  };
  const addToBag = () => {
    if (product.inStock === false) return;
    if (!size) { setNeedSize(true); return; }
    addItem(product, size);
  };

  const content = (
      <section className="sec">
        <div className="wrap" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'start' }}>
          <ProductViewer product={product} showCopy={false} onProductChange={handleViewerSelect} />
          <div>
            <p className="mono dim" style={{ marginBottom: '.5rem' }}>{product.cat} / {product.cname}</p>
            <h1 className="h-xl" style={{ marginBottom: '.75rem' }}>{product.name}</h1>
            <p className="price" style={{ marginBottom: '1rem' }}>{peso(product.price)}</p>
            <p style={{ marginBottom: '1rem' }}>{product.note || 'Blackdread Drop 01 piece.'}</p>

            <div style={{ display: 'grid', gap: '.9rem', marginBottom: '1.25rem' }}>
              <p className="mono"><strong>Color:</strong> {product.cname || '—'}</p>
              <p className="mono"><strong>Stock:</strong> {product.inStock === false ? 'Out of stock' : 'Available'}</p>
              <div>
                <p className="mono" style={{ marginBottom: '.5rem' }}><strong>Size:</strong> {product.one ? 'One size' : 'Select a size (S–XXL)'}</p>
                <SizePicker
                  sizes={sizes}
                  value={size}
                  onChange={(next) => { setSize(next); setNeedSize(false); }}
                  needed={needSize}
                  label={`Size for ${product.name}`}
                />
              </div>
            </div>

            <Button className="add" onClick={addToBag} disabled={product.inStock === false}>
              {product.inStock === false ? 'Out of stock' : 'Add to bag'}
            </Button>
            <button
              type="button"
              className="mono"
              onClick={() => { const res = toggleWishlist(product); setSaved(res.saved); }}
              aria-pressed={saved}
              style={{ marginTop: '.75rem', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '.74rem', textDecoration: 'underline', color: 'inherit', display: 'block' }}
            >
              {saved ? 'Saved to wishlist' : 'Save to wishlist'}
            </button>
            <p className="mono pmsg" aria-live="polite">{needSize ? 'Choose a size first' : ''}</p>

            <div className="admin-panel" style={{ marginTop: '1.5rem' }}>
              <h2 className="admin-panel-title">Size guide</h2>
              <p className="admin-panel-text">S (36–38"), M (38–40"), L (40–42"), XL (42–44"), XXL (44–46"). One-size items fit most.</p>
            </div>

            <div className="admin-panel" style={{ marginTop: '1rem' }}>
              <h2 className="admin-panel-title">Product reviews</h2>
              <p className="admin-panel-text">No reviews yet. Be the first to review this piece after your order.</p>
            </div>
          </div>
        </div>
      </section>
  );

  return bare ? content : <PageShell>{content}</PageShell>;
}
