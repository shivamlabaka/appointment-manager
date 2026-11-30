const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Cancelled'];

const formatDateTime = (dateValue) => {
  if (!dateValue) return '-';
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return dateValue;

  return parsed.toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function AppointmentList({ appointments, loading, updatingId, onStatusChange }) {
  if (loading) {
    return <p className="empty-state">Loading appointments...</p>;
  }

  if (appointments.length === 0) {
    return <p className="empty-state">No appointments found.</p>;
  }

  return (
    <div className="appointment-list">
      {appointments.map((appointment) => {
        const statusClass = (appointment.status || 'Pending').toLowerCase();
        const isUpdating = updatingId === appointment._id;

        return (
          <div className="appointment-item" key={appointment._id}>
            <div className="appointment-info">
              <div className="appointment-header">
                <h3 className="customer-name">{appointment.customerName}</h3>
                <span className={`status-badge status-${statusClass}`}>
                  {appointment.status}
                </span>
              </div>

              <div className="appointment-meta">
                <span>
                  <strong>Service:</strong> {appointment.service}
                </span>
                <span>
                  <strong>Date / Time:</strong> {formatDateTime(appointment.dateTime)}
                </span>
              </div>
            </div>

            <div className="appointment-actions">
              <label htmlFor={`status-${appointment._id}`} className="sr-only">
                Change status for {appointment.customerName}
              </label>
              <select
                id={`status-${appointment._id}`}
                value={appointment.status}
                disabled={isUpdating}
                onChange={(e) => onStatusChange(appointment._id, e.target.value)}
                className="status-select"
              >
                {STATUS_OPTIONS.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AppointmentList;
