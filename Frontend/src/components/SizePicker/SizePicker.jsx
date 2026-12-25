import './SizePicker.css';

export default function SizePicker({ sizes, value, onChange, needed = false, label }) {
  return (
    <div
      className={`sizes${needed ? ' need' : ''}`}
      style={{ '--n': sizes.length }}
      role="group"
      aria-label={label}
    >
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          className="sz"
          aria-pressed={value === size}
          onClick={() => onChange(size)}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
