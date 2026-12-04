function TaskFilter({ filter, setFilter, search, setSearch }) {
  const options = [
    { id: 'all', label: 'All' },
    { id: 'completed', label: 'Completed' },
    { id: 'pending', label: 'Pending' },
  ];

  return (
    <div className="filter-bar">
      <div className="filters">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={filter === opt.id ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <input
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="search tasks"
      />
    </div>
  );
}

export default TaskFilter;
