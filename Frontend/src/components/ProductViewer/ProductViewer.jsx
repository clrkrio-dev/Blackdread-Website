import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import Button from '../Button/Button';
import { fetchCatalog } from '../../services/catalog';
import { PRODUCTS } from '../../data/products';
import { peso } from '../../utils/format';
import { modelForProduct } from '../../utils/models';
import './ProductViewer.css';

const GlbViewer = lazy(() => import('../GlbViewer/GlbViewer'));

const VIEW_TABS = [
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'back', label: 'Back' },
  { id: 'print', label: 'Print' },
  { id: 'spin', label: 'Spin' },
];

function groupProducts(list) {
  const groups = [];
  const byName = new Map();
  for (const p of list || []) {
    if (!p || !p.name) continue;
    if (!byName.has(p.name)) {
      const group = { name: p.name, items: [] };
      byName.set(p.name, group);
      groups.push(group);
    }
    byName.get(p.name).items.push(p);
  }
  const hoodIdx = groups.findIndex((g) => g.items.some((i) => i.type === 'hood'));
  if (hoodIdx > 0) {
    const [hood] = groups.splice(hoodIdx, 1);
    groups.unshift(hood);
  }
  return groups;
}

export default function ProductViewer({ product = null, showCopy = true, onProductChange = null }) {
  const [catalog, setCatalog] = useState([]);
  const [selectedId, setSelectedId] = useState(product?.id || null);
  const [view, setView] = useState('front');
  const [failedSrc, setFailedSrc] = useState(null);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    let alive = true;
    fetchCatalog({ activeOnly: true })
      .then((list) => { if (alive) setCatalog(Array.isArray(list) ? list : []); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (product?.id) setSelectedId(product.id);
  }, [product?.id]);

  const groups = useMemo(() => {
    const base = catalog.length ? catalog : PRODUCTS;
    const hasProp = product?.id && base.some((p) => p.id === product.id);
    return groupProducts(hasProp || !product ? base : [product, ...base]);
  }, [catalog, product]);

  const group = groups.find((g) => g.items.some((i) => i.id === selectedId)) || groups[0] || null;
  const current = group?.items.find((i) => i.id === selectedId) || group?.items[0] || product;
  const modelSrc = modelForProduct(current);
  const modelFailed = failedSrc === modelSrc;

  const selectItem = (item) => {
    if (!item) return;
    setSelectedId(item.id);
    setView('front');
    if (onProductChange) onProductChange(item);
  };

  if (!current) {
    return <p className="mono dim">{catalog.length ? 'No products available yet.' : 'Loading viewer...'}</p>;
  }

  const resetView = () => {
    setView('front');
    setResetKey((k) => k + 1);
  };

  return (
    <div className={`pv${showCopy ? '' : ' pv-embedded'}`}>
      <div className="pv-controls">
        <p className="mono pv-label">Choose item</p>
        <div className="pv-items">
          {groups.map((g) => {
            const active = group && g.name === group.name;
            return (
              <button
                key={g.name}
                type="button"
                className={`pv-item-btn${active ? ' active' : ''}`}
                onClick={() => selectItem(g.items[0])}
                aria-pressed={active}
              >
                {g.name}
              </button>
            );
          })}
        </div>

        <p className="mono pv-label">Color</p>
        <div className="pv-colors">
          {group.items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`pv-swatch${item.id === current.id ? ' active' : ''}`}
              style={{ background: item.color || '#1a1a1a' }}
              onClick={() => selectItem(item)}
              aria-label={`${item.name} in ${item.cname || 'standard color'}`}
              aria-pressed={item.id === current.id}
              title={item.cname || ''}
            />
          ))}
          <span className="mono pv-color-name">{current.cname || 'Standard'}</span>
        </div>

        <button type="button" className="mono pv-reset" onClick={resetView}>
          Reset view
        </button>
      </div>

      <div className="pv-main">
        <p className="mono pv-hint">Drag to rotate · Scroll to zoom</p>
        <div className="pv-stage" aria-label={`${current.name} 3D viewer`}>
          <div className="pv-glb">
            {modelFailed ? (
              <p className="mono dim pv-glberr">3D model could not be loaded.</p>
            ) : (
              <Suspense fallback={<p className="mono dim pv-glberr">Loading 3D model…</p>}>
                <GlbViewer
                  key={`${modelSrc}:${resetKey}`}
                  src={modelSrc}
                  view={view}
                  label={`${current.name} 3D model. Drag to rotate.`}
                  onError={() => setFailedSrc(modelSrc)}
                />
              </Suspense>
            )}
          </div>
        </div>

        <div className="pv-tabs" role="tablist" aria-label={`${current.name} views`}>
          {VIEW_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={view === tab.id}
              className={`pv-tab mono${view === tab.id ? ' active' : ''}`}
              onClick={() => {
                setView(tab.id);
                if (tab.id === 'front') setResetKey((k) => k + 1);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {showCopy && (
        <div className="pv-copy">
          <p className="mono pv-kicker">Drop 01 / Live</p>
          <h2 className="h-xl pv-name">{current.name}</h2>
          <p className="pv-note">{current.note || 'Heavyweight cotton, boxy cuts and thick ink. Turn it around to see every detail up close.'}</p>
          <p className="pv-price">{peso(current.price)}</p>
          <p className="mono pv-meta">{current.cname} / {current.cat}</p>
          <div className="pv-cta">
            <Button to="/shop">Shop the drop</Button>
            <Button to={`/product/${current.id}`} variant="ghost">View product</Button>
          </div>
        </div>
      )}
    </div>
  );
}
