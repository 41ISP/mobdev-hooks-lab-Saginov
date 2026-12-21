import "./FilterChip.css";

function FilterChip({ active, onClick, label }) {
  return (
    <button
      className={`filter-chip ${active ? "filter-chip--active" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default FilterChip;