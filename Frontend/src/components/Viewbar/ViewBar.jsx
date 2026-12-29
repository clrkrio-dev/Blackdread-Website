export default function ViewBar({ view, showPrint, spinning, onView, onSpin }) {
  const names = ['front', 'side', 'back', ...(showPrint ? ['print'] : [])];
  return (
    <div className="views" role="group" aria-label="Camera view">
      {names.map(name => (
        <button key={name} type="button" aria-pressed={view === name} onClick={() => onView(name)}>{name}</button>
      ))}
      <button type="button" aria-pressed={spinning} onClick={onSpin}>Spin</button>
    </div>
  );
}
