import { Link } from 'react-router-dom';
const EMPTY_LIST = [];
import { useMemo } from 'react';
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchProductsAdmin } from '../../services/admin';
import { peso } from '../../utils/format';

// Categories are the product `category` field (no separate Category model),
// so this overview is derived from the catalog.
export default function AdminCategories() {
  const { data, loading, error } = useAdminFetch(() => fetchProductsAdmin(), []);
  const products = data || EMPTY_LIST;

  const rows = useMemo(() => {
    const map = new Map();
    for (const p of products) {
      const stock = (p.variants || []).reduce((sum, v) => sum + (v.stock || 0), 0);
      const row = map.get(p.category) || { category: p.category, products: 0, active: 0, stock: 0, priceSum: 0 };
      row.products += 1;
      if (p.isActive) row.active += 1;
      row.stock += stock;
      row.priceSum += Number(p.price || 0);
      map.set(p.category, row);
    }
    return Array.from(map.values())
      .map((r) => ({ ...r, avgPrice: r.products ? r.priceSum / r.products : 0 }))
      .sort((a, b) => b.products - a.products);
  }, [products]);

  return (
    <AdminLayout title="Categories" subtitle="Product categories derived from the catalog. Manage them via Products.">
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && rows.length === 0} emptyText="No categories yet — create a product to add one." />
      {rows.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Category</th><th>Products</th><th>Active</th><th>Stock units</th><th>Avg price</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.category}>
                  <td>{r.category}</td>
                  <td>{r.products}</td>
                  <td>{r.active}</td>
                  <td>{r.stock}</td>
                  <td>{peso(Math.round(r.avgPrice))}</td>
                  <td><Link className="mono admin-panel-link" style={{ marginTop: 0 }} to={`/admin/products?cat=${encodeURIComponent(r.category)}`}>View →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="admin-panel">
        <h2 className="admin-panel-title">How categories work</h2>
        <p className="admin-panel-text">A category is set on each product. Create or edit products to add or rename categories.</p>
        <Link className="mono admin-panel-link" to="/admin/products">Go to Products →</Link>
      </div>
    </AdminLayout>
  );
}
