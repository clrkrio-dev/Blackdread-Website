import PageShell from '../../components/PageShell/PageShell';
import Details from '../../components/Details/Details';

// The separate details page (/details). The section itself lives in
// components/Details/Details.jsx, which the dashboard (/home) also uses.
export default function DetailsPage() {
  return (
    <PageShell>
      <Details />
    </PageShell>
  );
}
