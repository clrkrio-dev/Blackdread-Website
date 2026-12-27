import PageShell from '../../components/PageShell/PageShell';
import Shop from '../../components/Shop/Shop';

// The separate shop page (/shop). The section itself lives in
// components/Shop/Shop.jsx, which the dashboard (/home) also uses.
export default function ShopPage() {
  return (
    <PageShell>
      <Shop />
    </PageShell>
  );
}
