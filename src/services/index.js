import apiClient from './apiClient';

export const projectService = {
  getProjects: (page = 1, limit = 6) => apiClient.get(`/projects?page=${page}&limit=${limit}`),
  getProjectById: (id) => apiClient.get(`/projects/${id}`),
  createProject: (formData) => apiClient.post('/projects', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateProject: (id, formData) => apiClient.put(`/projects/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteProject: (id) => apiClient.delete(`/projects/${id}`)
};

export const clientService = {
  getClients: (page = 1, limit = 6) => apiClient.get(`/clients?page=${page}&limit=${limit}`),
  getClientById: (id) => apiClient.get(`/clients/${id}`),
  createClient: (formData) => apiClient.post('/clients', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateClient: (id, formData) => apiClient.put(`/clients/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteClient: (id) => apiClient.delete(`/clients/${id}`)
};

export const contactService = {
  submitContact: (data) => apiClient.post('/contact', data),
  getContacts: (page = 1, limit = 10) => apiClient.get(`/contact?page=${page}&limit=${limit}`),
  deleteContact: (id) => apiClient.delete(`/contact/${id}`)
};

export const newsletterService = {
  subscribe: (email) => apiClient.post('/subscribe', { email }),
  getSubscribers: (page = 1, limit = 10) => apiClient.get(`/subscribers?page=${page}&limit=${limit}`),
  deleteSubscriber: (id) => apiClient.delete(`/subscribers/${id}`)
};
