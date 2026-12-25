import './FilterBar.css';

export default function FilterBar({ categories, value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className="chip-btn"
          aria-pressed={category === value}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
