import { useState } from 'react';

const INITIAL_FORM = {
  customerName: '',
  service: '',
  dateTime: '',
  status: 'Pending',
};

function AppointmentForm({ onAddAppointment }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required.';
    }

    if (!formData.service.trim()) {
      newErrors.service = 'Service is required.';
    }

    if (!formData.dateTime) {
      newErrors.dateTime = 'Date and time is required.';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required.';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const parsedDate = new Date(formData.dateTime);
      await onAddAppointment({
        customerName: formData.customerName.trim(),
        service: formData.service.trim(),
        dateTime: Number.isNaN(parsedDate.getTime())
          ? formData.dateTime
          : parsedDate.toISOString(),
        status: formData.status,
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to add appointment. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="card">
      <h2 className="section-title">Add Appointment</h2>

      {submitError && (
        <div className="error-banner" role="alert">
          {submitError}
        </div>
      )}

      <form className="appointment-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="customerName">Customer Name *</label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              placeholder="e.g. Alex Morgan"
              value={formData.customerName}
              onChange={handleChange}
              className={errors.customerName ? 'input-error' : ''}
            />
            {errors.customerName && (
              <span className="field-error">{errors.customerName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="service">Service *</label>
            <input
              id="service"
              name="service"
              type="text"
              placeholder="e.g. Consultation"
              value={formData.service}
              onChange={handleChange}
              className={errors.service ? 'input-error' : ''}
            />
            {errors.service && <span className="field-error">{errors.service}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="dateTime">Date &amp; Time *</label>
            <input
              id="dateTime"
              name="dateTime"
              type="datetime-local"
              value={formData.dateTime}
              onChange={handleChange}
              className={errors.dateTime ? 'input-error' : ''}
            />
            {errors.dateTime && <span className="field-error">{errors.dateTime}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={errors.status ? 'input-error' : ''}
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            {errors.status && <span className="field-error">{errors.status}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Adding...' : 'Add Appointment'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AppointmentForm;
