import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Movies endpoints
export const getMovie = () => api.get('/moviesData');
export const createMovie = (data) => api.post('/moviesData', data);
export const updateMovie = (id, data) => api.put(`/moviesData/${id}`, data);
export const deleteMovie = (id) => api.delete(`/moviesData/${id}`);

// Authentication endpoints
export const getAllUsers = () => api.get('/users');
export const registerUser = (data) => api.post('/users', data);
export const loginUser = (email, password) => api.get('/users', {
  params: { email, password }
});
export const getUserById = (id) => api.get(`/users/${id}`);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);