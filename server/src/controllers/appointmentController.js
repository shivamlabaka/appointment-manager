const Appointment = require('../models/Appointment');

const getAppointments = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }

    const appointments = await Appointment.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ appointments });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch appointments' });
  }
};

const createAppointment = async (req, res) => {
  const { customerName, service, dateTime, status } = req.body || {};

  if (!customerName?.trim() || !service?.trim() || !dateTime) {
    return res.status(400).json({
      message: 'Customer name, service, and date/time are required',
    });
  }

  const parsedDate = new Date(dateTime);
  if (Number.isNaN(parsedDate.getTime())) {
    return res.status(400).json({ message: 'Invalid dateTime format' });
  }

  try {
    const payload = {
      customerName: customerName.trim(),
      service: service.trim(),
      dateTime: parsedDate,
    };
    if (status) {
      payload.status = status;
    }

    const newAppoint = await Appointment.create(payload);
    return res.status(201).json({
      message: 'Appointment created successfully',
      newAppoint,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Failed to create appointment' });
  }
};

const updateAppointmentStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};

  if (!status) {
    return res.status(400).json({ message: 'Status is required' });
  }

  try {
    const appoint = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!appoint) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    return res.status(200).json({
      message: 'Status updated successfully',
      appoint,
    });
  } catch (error) {
    if (error.name === 'CastError' || error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Failed to update appointment status' });
  }
};

module.exports = {
  getAppointments,
  createAppointment,
  updateAppointmentStatus,
};
