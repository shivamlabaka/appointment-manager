const STATUS_OPTIONS = ['All', 'Pending', 'Confirmed', 'Cancelled'];

function StatusFilter({ selectedStatus, onFilterChange }) {
  return (
    <div className="status-filter" role="group" aria-label="Filter appointments by status">
      {STATUS_OPTIONS.map((status) => (
        <button
          key={status}
          type="button"
          className={`filter-btn ${selectedStatus === status ? 'active' : ''}`}
          onClick={() => onFilterChange(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
