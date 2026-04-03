export default function FilterBar({ filters, onChange }) {
  function updateField(event) {
    onChange({ ...filters, [event.target.name]: event.target.value });
  }

  return (
    <div className="filter-bar">
      <input
        name="batch"
        placeholder="Filter by batch"
        value={filters.batch}
        onChange={updateField}
      />
      <input
        name="tech"
        placeholder="Filter by tech stack"
        value={filters.tech}
        onChange={updateField}
      />
      <input
        name="category"
        placeholder="Filter by category"
        value={filters.category}
        onChange={updateField}
      />
    </div>
  );
}

