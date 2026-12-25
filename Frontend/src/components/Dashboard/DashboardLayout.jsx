import { Link } from 'react-router-dom';
import PageShell from '../PageShell/PageShell';
import { useAuth } from '../../hooks/useAuth';
import './DashboardLayout.css';

export default function DashboardLayout({ eyebrow, title, lead, cards = [], children }) {
  const { user } = useAuth();

  return (
    <PageShell>
      <section className="sec">
        <div className="wrap">
          <div className="dash-head">
            <p className="mono dash-eyebrow">{eyebrow}</p>
            <h1 className="h-xl fuzz">{title}</h1>
            {lead && <p className="dash-lead">{lead}</p>}
            {user && (
              <p className="mono dash-user">
                Signed in as <span className="dash-user-name">{user.name}</span> ({user.role})
              </p>
            )}
          </div>

          {cards.length > 0 && (
            <div className="dash-grid" aria-label="Dashboard sections">
              {cards.map((card) => (
                <article className="dash-card" key={card.title}>
                  <p className="mono dash-card-label">{card.label}</p>
                  <h2 className="dash-card-title">{card.title}</h2>
                  <p className="dash-card-text">{card.text}</p>
                  {card.to && (
                    <Link className="mono dash-card-link" to={card.to}>
                      {card.linkLabel || 'Open'}
                    </Link>
                  )}
                </article>
              ))}
            </div>
          )}

          {children}
        </div>
      </section>
    </PageShell>
  );
}
