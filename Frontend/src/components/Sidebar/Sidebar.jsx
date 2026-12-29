export default function Sidebar({ panel, onPanel, onTour }) {
  const tab = (name, label) => (
    <button type="button" aria-expanded={panel === name} onClick={() => onPanel(name)}>{label}</button>
  );
  return (
    <aside className="rail">
      <div className="logo" role="img" aria-label="BLACKDREAD" />
      <nav aria-label="Main">
        {tab('shop', 'Shop')}
        {tab('details', 'Details')}
        <button type="button" onClick={onTour}>Lookbook</button>
        {tab('about', 'About')}
      </nav>
      <div className="est">EST. 2026</div>
    </aside>
  );
}
