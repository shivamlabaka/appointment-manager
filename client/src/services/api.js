import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const getAppointments = async () => {
  const response = await API.get('/appointments');
  return response.data.appointments || response.data;
};

export const createAppointment = async (appointmentData) => {
  const response = await API.post('/appointments', appointmentData);
  return response.data.newAppoint || response.data.appointment || response.data;
};

export const updateAppointmentStatus = async (id, status) => {
  const response = await API.patch(`/appointments/${id}/status`, { status });
  return response.data.appoint || response.data.appointment || response.data;
};

export default API;
