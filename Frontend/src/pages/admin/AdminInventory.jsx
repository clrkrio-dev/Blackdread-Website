import { useMemo, useState } from 'react';
const EMPTY_LIST = [];
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchProductsAdmin } from '../../services/admin';
import { api } from '../../utils/api';
import { stockTone } from '../../utils/format';

const emptyVariant = { productId: '', sku: '', size: 'M', color: '', stock: '0' };

export default function AdminInventory() {
  const [adjustments, setAdjustments] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [variantForm, setVariantForm] = useState(emptyVariant);
  const [showVariantForm, setShowVariantForm] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const { data, loading, error: loadError, reload } = useAdminFetch(() => fetchProductsAdmin(), []);
  const products = data || EMPTY_LIST;

  const variants = useMemo(() => products.flatMap((p) => (p.variants || []).map((v) => ({
    ...v,
    productName: p.name,
    productSlug: p.slug,
    productActive: p.isActive,
  }))), [products]);

  const adjust = async (variant) => {
    const qty = parseInt(adjustments[variant.id], 10);
    if (!Number.isInteger(qty) || qty === 0) {
      setError('Enter a non-zero quantity (negative removes stock).');
      return;
    }
    setBusyId(variant.id);
    setError('');
    setMessage('');
    try {
      await api.patch(`/api/inventory/${variant.id}`, { quantityChange: qty, note: 'Admin adjustment' });
      setMessage(`Adjusted ${variant.sku} by ${qty > 0 ? `+${qty}` : qty}.`);
      setAdjustments((a) => ({ ...a, [variant.id]: '' }));
      reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not adjust inventory.');
    } finally {
      setBusyId(null);
    }
  };

  const setV = (key) => (e) => setVariantForm((f) => ({ ...f, [key]: e.target.value }));

  const createVariant = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.post(`/api/products/${variantForm.productId}/variants`, {
        sku: variantForm.sku.trim(),
        size: variantForm.size.trim(),
        color: variantForm.color.trim(),
        stock: parseInt(variantForm.stock, 10) || 0,
      });
      setMessage('Variant added.');
      setShowVariantForm(false);
      setVariantForm(emptyVariant);
      reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add the variant.');
    }
  };

  return (
    <AdminLayout title="Inventory" subtitle="Track stock per variant and adjust levels.">
      <div className="admin-toolbar">
        <span className="mono" style={{ color: 'var(--dim)' }}>{variants.length} variants</span>
        <button type="button" className="admin-btn admin-btn-sm" onClick={() => setShowVariantForm((o) => !o)}>Add variant</button>
      </div>

      {message && <p className="mono admin-note admin-msg" role="status">{message}</p>}
      {error && <p className="mono admin-note admin-note-error admin-msg" role="alert">{error}</p>}
      <AdminFeedback loading={loading} error={loadError} empty={!loading && !loadError && variants.length === 0} emptyText="No variants yet â€” add a product or variant first." />

      {showVariantForm && (
        <form className="admin-form" onSubmit={createVariant}>
          <h2 className="admin-panel-title">Add variant</h2>
          <div className="admin-form-grid">
            <label className="admin-field"><span className="mono">Product *</span>
              <select className="admin-select" required value={variantForm.productId} onChange={setV('productId')}>
                <option value="">Select productâ€¦</option>
                {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.slug})</option>)}
              </select>
            </label>
            <label className="admin-field"><span className="mono">SKU *</span><input className="admin-input" required value={variantForm.sku} onChange={setV('sku')} /></label>
            <label className="admin-field"><span className="mono">Size *</span><input className="admin-input" required value={variantForm.size} onChange={setV('size')} /></label>
            <label className="admin-field"><span className="mono">Color *</span><input className="admin-input" required value={variantForm.color} onChange={setV('color')} /></label>
            <label className="admin-field"><span className="mono">Initial stock</span><input className="admin-input" type="number" min="0" step="1" value={variantForm.stock} onChange={setV('stock')} /></label>
          </div>
          <div className="admin-form-actions">
            <button type="submit" className="admin-btn admin-btn-sm">Add variant</button>
            <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => setShowVariantForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {variants.length > 0 && (
        <>
          <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>SKU</th><th>Product</th><th>Size</th><th>Color</th><th>Stock</th><th>Adjust (+ / âˆ’)</th></tr></thead>
            <tbody>
              {(expanded ? variants : variants.slice(0, 10)).map((v) => (
                <tr key={v.id}>
                  <td>{v.sku}<span className="mono admin-cell-sub">{v.productSlug}</span></td>
                  <td>{v.productName}{!v.productActive && <span className="mono admin-cell-sub">archived</span>}</td>
                  <td>{v.size}</td>
                  <td>{v.color}</td>
                  <td><StatusBadge tone={stockTone(v.stock)}>{v.stock}</StatusBadge></td>
                  <td>
                    <div className="admin-row-actions">
                      <input className="admin-input admin-input-sm" type="number" step="1" placeholder="e.g. +5 / -1" value={adjustments[v.id] || ''} onChange={(e) => setAdjustments((a) => ({ ...a, [v.id]: e.target.value }))} aria-label={`Quantity change for ${v.sku}`} />
                      <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" disabled={busyId === v.id} onClick={() => adjust(v)}>{busyId === v.id ? 'Savingâ€¦' : 'Apply'}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={variants.length} preview={10} />
        </>
      )}
    </AdminLayout>
  );
}
