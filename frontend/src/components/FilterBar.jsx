const filters = ['All', 'Cat', 'Dog', 'Rabbit', 'Bird'];

export default function FilterBar({ selected, onChange }) {
  return (
    <div className="filter-row" aria-label="Filter pets by species">
      {filters.map((filter) => (
        <button
          className={`filter-button ${selected === filter ? 'active' : ''}`}
          key={filter}
          onClick={() => onChange(filter)}
          type="button"
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
