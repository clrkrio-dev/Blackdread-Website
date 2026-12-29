import { Suspense, lazy, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductVisual from '../ProductVisual/ProductVisual';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import { modelForProduct } from '../../utils/models';
import './LandingCategories.css';

const GlbViewer = lazy(() => import('../GlbViewer/GlbViewer'));

const TILES = CATEGORIES.filter((cat) => cat !== 'All').map((cat) => {
  const pieces = PRODUCTS.filter((p) => p.cat === cat);
  return { cat, count: pieces.length, product: pieces[0] };
});

export default function LandingCategories() {
  const [failed, setFailed] = useState(() => new Set());
  const dragStart = useRef(null);

  const onStagePointerDown = (e) => {
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const onStageClick = (e) => {
    const start = dragStart.current;
    dragStart.current = null;
    if (!start) return;
    const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
    if (moved > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h-xl fuzz">Categories</h2>
          <p className="mono landing-cat-meta">Shop by category / {TILES.length} categories</p>
        </div>
        <div className="landing-cat-grid">
          {TILES.map(({ cat, count, product }) => (
            <Link
              key={cat}
              className="landing-cat-tile"
              to={`/shop?cat=${encodeURIComponent(cat)}`}
              aria-label={`Shop ${cat}, ${count} ${count === 1 ? 'piece' : 'pieces'}`}
            >
              <span className="landing-cat-stage" onPointerDown={onStagePointerDown} onClick={onStageClick}>
                {failed.has(product.id) ? (
                  <ProductVisual product={product} />
                ) : (
                  <Suspense fallback={<ProductVisual product={product} />}>
                    <GlbViewer
                      src={modelForProduct(product)}
                      view="spin"
                      zoomable={false}
                      label={`${product.name} 3D model. Drag to rotate.`}
                      onError={() => setFailed((prev) => new Set(prev).add(product.id))}
                    />
                  </Suspense>
                )}
              </span>
              <span className="landing-cat-row">
                <span className="landing-cat-name">{cat}</span>
                <span className="mono dim">{count} {count === 1 ? 'piece' : 'pieces'}</span>
                <span className="landing-cat-arrow" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
