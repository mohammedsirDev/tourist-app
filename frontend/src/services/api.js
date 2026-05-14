import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Attach JWT token to every request
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Sites
export const getSites = (params) => API.get('/sites', { params });
export const getSite = (id) => API.get(`/sites/${id}`);
export const createSite = (data) => API.post('/sites', data);
export const updateSite = (id, data) => API.put(`/sites/${id}`, data);
export const deleteSite = (id) => API.delete(`/sites/${id}`);

// Reviews
export const getSiteReviews = (siteId) => API.get(`/reviews/site/${siteId}`);
export const getMyReviews = () => API.get('/reviews/my');
export const createReview = (data) => API.post('/reviews', data);
export const deleteReview = (id) => API.delete(`/reviews/${id}`);

// Interactions
export const getFavorites = () => API.get('/interactions/favorites');
export const getVisited = () => API.get('/interactions/visited');
export const toggleInteraction = (siteId, type) =>
  API.post('/interactions/toggle', { siteId: String(siteId), type });
export const recordView = (siteId) =>
  API.post('/interactions/view', { siteId: String(siteId) });

// User
export const getMe = () => API.get('/users/me');
export const updateMe = (data) => API.put('/users/me', data);
export const changePassword = (data) => API.put('/users/me/password', data);

export default API;
