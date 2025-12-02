import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Services API
export const servicesAPI = {
  getNearbyServices: (latitude, longitude, serviceType, radius) =>
    apiClient.get('/services/nearby', {
      params: { latitude, longitude, serviceType, radius },
    }),
  getAllServices: (serviceType, page, limit, search) =>
    apiClient.get('/services', {
      params: { serviceType, page, limit, search },
    }),
  getServiceById: (id) => apiClient.get(`/services/${id}`),
  createService: (data) => apiClient.post('/services', data),
  updateService: (id, data) => apiClient.put(`/services/${id}`, data),
  deleteService: (id) => apiClient.delete(`/services/${id}`),
  getServiceTypes: () => apiClient.get('/services/types'),
};

// Reviews API
export const reviewsAPI = {
  addReview: (data) => apiClient.post('/reviews', data),
  getReviews: (serviceProviderId) =>
    apiClient.get(`/reviews/${serviceProviderId}`),
};

// Admin API
export const adminAPI = {
  login: (email, password) =>
    apiClient.post('/admin/login', { email, password }),
  getPendingApprovals: () => apiClient.get('/admin/approvals/pending'),
  approveService: (serviceId) =>
    apiClient.put(`/admin/approvals/${serviceId}`),
  rejectService: (serviceId) =>
    apiClient.delete(`/admin/approvals/${serviceId}`),
  getPendingReviews: () => apiClient.get('/admin/reviews/pending'),
  approveReview: (reviewId) =>
    apiClient.put(`/admin/reviews/${reviewId}`),
  getDashboardStats: () => apiClient.get('/admin/dashboard/stats'),
  getAllServices: () => apiClient.get('/admin/services'),
};

export default apiClient;
