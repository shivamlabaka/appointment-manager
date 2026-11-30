import { useEffect, useState } from 'react';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';
import StatusFilter from './components/StatusFilter';
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
} from './services/api';
import './App.css';

function App() {
  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getAppointments();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Could not load appointments. Please check if the server is running.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleAddAppointment = async (newAppointmentData) => {
    const created = await createAppointment(newAppointmentData);
    setAppointments((prev) => [created, ...prev]);
    setError('');
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    setError('');

    try {
      const updated = await updateAppointmentStatus(id, newStatus);
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, ...updated, status: updated?.status || newStatus } : item
        )
      );
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to update appointment status.';
      setError(message);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesStatus =
      statusFilter === 'All' || appointment.status === statusFilter;
    const matchesSearch = (appointment.customerName || '')
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1>Appointment Manager</h1>
        <p className="subtitle">Manage, filter, and update customer appointments</p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" className="retry-btn" onClick={fetchAppointments}>
            Retry
          </button>
        </div>
      )}

      <main className="main-content">
        <AppointmentForm onAddAppointment={handleAddAppointment} />

        <section className="card">
          <div className="list-header">
            <h2 className="section-title">Appointments</h2>
            <span className="appointment-count">
              Showing {filteredAppointments.length} of {appointments.length}
            </span>
          </div>

          <div className="controls-bar">
            <StatusFilter
              selectedStatus={statusFilter}
              onFilterChange={setStatusFilter}
            />

            <div className="search-box">
              <label htmlFor="customerSearch" className="sr-only">
                Search by customer name
              </label>
              <input
                id="customerSearch"
                type="search"
                placeholder="Search by customer name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <AppointmentList
            appointments={filteredAppointments}
            loading={loading}
            updatingId={updatingId}
            onStatusChange={handleStatusChange}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
