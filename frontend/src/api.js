
import axios from 'axios';

// Update BASE_URL if your backend runs on a different origin/port
const BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: BASE_URL
});

export const getEmployees = () => api.get('/api/v1/employees');
export const getEmployee = (id) => api.get(`/api/v1/employees/${id}`);
export const createEmployee = (data) => api.post('/api/v1/employees', data);
export const updateEmployee = (id, data) => api.put(`/api/v1/employees/${id}`, data);
export const deleteEmployee = (id) => api.delete(`/api/v1/employees/${id}`);

export default api;
