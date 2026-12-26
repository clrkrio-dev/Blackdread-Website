import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { fetchCatalog } from '../../services/catalog';
import { CUSTOMER_MENU } from '../../utils/roles';

export default function CustomerCategories() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let alive = true;
    fetchCatalog({ activeOnly: true }).then((list) => { if (alive) setProducts(Array.isArray(list) ? list : []); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const categories = useMemo(() => {
    const counts = new Map();
    for (const p of products) {
      const cat = p.cat || 'Other';
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="Categories" subtitle="Browse Drop 01 by category." menu={CUSTOMER_MENU}>
      <div className="admin-panel">
        {categories.length === 0 ? (
          <p className="admin-panel-text">No categories available right now.</p>
        ) : (
          <ul className="admin-list">
            {categories.map((cat) => (
              <li key={cat.name}>
                <Link to={`/dashboard/customer/shop?cat=${encodeURIComponent(cat.name)}`}>
                  <strong>{cat.name}</strong>
                </Link>
                <span className="admin-panel-text"> — {cat.count} piece(s)</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RoleSectionPage>
  );
}
