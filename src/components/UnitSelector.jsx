export default function UnitSelector({ units, onChange }) {
  return (
    <div className="unit-selector">
      <button
        type="button"
        className={units === 'metric' ? 'active' : ''}
        onClick={() => onChange('metric')}
        aria-pressed={units === 'metric'}
      >
        °C
      </button>

      <button
        type="button"
        className={units === 'imperial' ? 'active' : ''}
        onClick={() => onChange('imperial')}
        aria-pressed={units === 'imperial'}
      >
        °F
      </button>
    </div>
  );
}