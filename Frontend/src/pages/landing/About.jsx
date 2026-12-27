import PageShell from '../../components/PageShell/PageShell';
import About from '../../components/About/About';

// The separate about page (/about). The section itself lives in
// components/About/About.jsx, which the dashboard (/home) also uses.
export default function AboutPage() {
  return (
    <PageShell>
      <About />
    </PageShell>
  );
}
