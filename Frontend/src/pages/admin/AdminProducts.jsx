import { useEffect, useMemo, useState } from 'react';
const EMPTY_LIST = [];
import { useSearchParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchProductsAdmin } from '../../services/admin';
import { api } from '../../utils/api';
import { peso, stockTone } from '../../utils/format';

const emptyForm = {
  name: '', slug: '', category: '', price: '', description: '',
  isActive: true, isFeatured: false,
  sku: '', size: 'M', color: '', stock: '0',
};

function slugify(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function AdminProducts() {
  const [params] = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(params.get('cat') || 'All');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmArchiveId, setConfirmArchiveId] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(1);

  const { data, loading, error: loadError, reload } = useAdminFetch(
    () => fetchProductsAdmin({ search }),
    [search],
  );
  const products = data || EMPTY_LIST;
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))).sort()],
    [products],
  );
  const effectiveCategory = categories.includes(category) ? category : 'All';
  const visible = effectiveCategory === 'All'
    ? products
    : products.filter((p) => p.category === effectiveCategory);
  // Pagination over the full filtered catalog (fetched up to the API cap),
  // with the preview toggle applied within the current page.
  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const effectivePage = Math.min(page, totalPages);
  const paged = visible.slice((effectivePage - 1) * PAGE_SIZE, effectivePage * PAGE_SIZE);
  const visibleRows = expanded ? paged : paged.slice(0, 5);

  const set = (key) => (e) => setForm((f) => ({
    ...f,
    [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
  }));

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setError('');
    setMessage('');
    setFormOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name || '', slug: p.slug || '', category: p.category || '',
      price: String(p.price ?? ''), description: p.description || '',
      isActive: Boolean(p.isActive), isFeatured: Boolean(p.isFeatured),
      sku: '', size: 'M', color: '', stock: '0',
    });
    setError('');
    setMessage('');
    setFormOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      if (editing) {
        await api.patch(`/api/products/${editing.id}`, {
          name: form.name.trim(),
          slug: form.slug.trim() || slugify(form.name),
          category: form.category.trim(),
          price: Number(form.price),
          description: form.description.trim() || null,
          isActive: form.isActive,
          isFeatured: form.isFeatured,
        });
        setMessage(`Updated ${form.name}.`);
      } else {
        await api.post('/api/products', {
          name: form.name.trim(),
          slug: form.slug.trim() || slugify(form.name),
          category: form.category.trim(),
          price: Number(form.price),
          description: form.description.trim() || null,
          isActive: form.isActive,
          isFeatured: form.isFeatured,
          images: [],
          variants: [{
            sku: form.sku.trim() || `${(form.slug.trim() || slugify(form.name)).toUpperCase()}-${form.size}`,
            size: form.size || 'M',
            color: form.color.trim() || 'Black',
            stock: parseInt(form.stock, 10) || 0,
          }],
        });
        setMessage(`Created ${form.name}.`);
      }
      setFormOpen(false);
      setEditing(null);
      reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save the product. Check the fields and try again.');
    } finally {
      setSaving(false);
    }
  };

  const onArchive = async (p) => {
    setSaving(true);
    setError('');
    try {
      await api.delete(`/api/products/${p.id}`);
      setMessage(`Archived ${p.name}.`);
      setConfirmArchiveId(null);
      reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not archive this product.');
    } finally {
      setSaving(false);
    }
  };

  // Escape closes the floating form card
  useEffect(() => {
    if (!formOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setFormOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [formOpen]);

  return (
    <AdminLayout title="Products" subtitle="Manage products in the catalog â€” create, edit, and archive.">
      <form className="admin-toolbar" onSubmit={(e) => { e.preventDefault(); setSearch(searchInput.trim()); setPage(1); }}>
        <input className="admin-input" type="search" placeholder="Search productsâ€¦" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} aria-label="Search products" />
        <select className="admin-select" value={effectiveCategory} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Filter by category">
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <button type="submit" className="admin-btn admin-btn-ghost admin-btn-sm">Search</button>
        <button type="button" className="admin-btn admin-btn-sm" onClick={openCreate}>New product</button>
      </form>

      {message && <p className="mono admin-note admin-msg" role="status">{message}</p>}
      {error && <p className="mono admin-note admin-note-error admin-msg" role="alert">{error}</p>}
      <AdminFeedback loading={loading} error={loadError} empty={!loading && !loadError && visible.length === 0} emptyText="No products found for this filter. Create your first product." />

      {formOpen && (
        <>
          <button type="button" className="admin-form-backdrop" aria-label="Close form" onClick={() => setFormOpen(false)} />
          <form className="admin-form admin-form-float" onSubmit={onSubmit} role="dialog" aria-modal="true" aria-label={editing ? `Edit ${editing.name}` : 'New product'}>
            <div className="admin-form-head">
              <h2 className="admin-panel-title">{editing ? `Edit ${editing.name}` : 'New product'}</h2>
              <button type="button" className="mono admin-form-close" onClick={() => setFormOpen(false)}>Close</button>
            </div>
          <div className="admin-form-grid">
            <label className="admin-field"><span className="mono">Name *</span><input className="admin-input" required value={form.name} onChange={set('name')} /></label>
            <label className="admin-field"><span className="mono">Slug</span><input className="admin-input" value={form.slug} onChange={set('slug')} placeholder="auto from name" /></label>
            <label className="admin-field"><span className="mono">Category *</span><input className="admin-input" required value={form.category} onChange={set('category')} list="admin-categories" /></label>
            <datalist id="admin-categories">
              {categories.filter((c) => c !== 'All').map((c) => <option key={c} value={c} />)}
            </datalist>
            <label className="admin-field"><span className="mono">Price (â‚±) *</span><input className="admin-input" required type="number" min="0" step="0.01" value={form.price} onChange={set('price')} /></label>
            <label className="admin-field admin-field-wide"><span className="mono">Description</span><input className="admin-input" value={form.description} onChange={set('description')} /></label>
            {!editing && (
              <>
                <label className="admin-field"><span className="mono">Variant SKU</span><input className="admin-input" value={form.sku} onChange={set('sku')} placeholder="auto from slug + size" /></label>
                <label className="admin-field"><span className="mono">Variant size</span><input className="admin-input" value={form.size} onChange={set('size')} /></label>
                <label className="admin-field"><span className="mono">Variant color</span><input className="admin-input" value={form.color} onChange={set('color')} placeholder="Black" /></label>
                <label className="admin-field"><span className="mono">Initial stock</span><input className="admin-input" type="number" min="0" step="1" value={form.stock} onChange={set('stock')} /></label>
              </>
            )}
            <label className="admin-check"><input type="checkbox" checked={form.isActive} onChange={set('isActive')} /> Active</label>
            <label className="admin-check"><input type="checkbox" checked={form.isFeatured} onChange={set('isFeatured')} /> Featured</label>
          </div>
          <div className="admin-form-actions">
            <button type="submit" className="admin-btn admin-btn-sm" disabled={saving}>{saving ? 'Savingâ€¦' : editing ? 'Save changes' : 'Create product'}</button>
            <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => setFormOpen(false)}>Cancel</button>
          </div>
          </form>
        </>
      )}

      {!loading && visible.length > 0 && (
        <>
          <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Variants</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {visibleRows.map((p) => {
                const stock = (p.variants || []).reduce((sum, v) => sum + (v.stock || 0), 0);
                return (
                  <tr key={p.id}>
                    <td>{p.name}<span className="mono admin-cell-sub">{p.slug}</span></td>
                    <td>{p.category}</td>
                    <td>{peso(p.price)}</td>
                    <td>{(p.variants || []).length}</td>
                    <td><StatusBadge tone={stockTone(stock)}>{stock}</StatusBadge></td>
                    <td>
                      {p.isActive ? <StatusBadge tone="good">Active</StatusBadge> : <StatusBadge tone="danger">Archived</StatusBadge>}
                      {p.isFeatured && <> <StatusBadge>Featured</StatusBadge></>}
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => openEdit(p)}>Edit</button>
                        {confirmArchiveId === p.id ? (
                          <>
                            <button type="button" className="admin-btn admin-btn-danger admin-btn-sm" disabled={saving} onClick={() => onArchive(p)}>Confirm archive</button>
                            <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => setConfirmArchiveId(null)}>Cancel</button>
                          </>
                        ) : (
                          <button type="button" className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => setConfirmArchiveId(p.id)}>Archive</button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={paged.length} />
        <div className="admin-pagination">
          <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" disabled={effectivePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</button>
          <span className="mono admin-pagination-info">Page {effectivePage} of {totalPages} · {visible.length} products</span>
          <button type="button" className="admin-btn admin-btn-ghost admin-btn-sm" disabled={effectivePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</button>
        </div>
        </>
      )}
    </AdminLayout>
  );
}
