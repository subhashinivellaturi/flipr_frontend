// API Service for all backend calls
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Projects API
export const projectService = {
  async getProjects(page = 1, limit = 10) {
    const response = await fetch(`${API_BASE_URL}/projects?page=${page}&limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch projects');
    return response.json();
  },

  async getProject(id) {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`);
    if (!response.ok) throw new Error('Failed to fetch project');
    return response.json();
  },

  async createProject(formData) {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      body: formData // FormData with image file
    });
    if (!response.ok) throw new Error('Failed to create project');
    return response.json();
  },

  async updateProject(id, formData) {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      body: formData
    });
    if (!response.ok) throw new Error('Failed to update project');
    return response.json();
  },

  async deleteProject(id) {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete project');
    return response.json();
  }
};

// Clients API
export const clientService = {
  async getClients(page = 1, limit = 6) {
    const response = await fetch(`${API_BASE_URL}/clients?page=${page}&limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch clients');
    return response.json();
  },

  async getClient(id) {
    const response = await fetch(`${API_BASE_URL}/clients/${id}`);
    if (!response.ok) throw new Error('Failed to fetch client');
    return response.json();
  },

  async createClient(formData) {
    const response = await fetch(`${API_BASE_URL}/clients`, {
      method: 'POST',
      body: formData
    });
    if (!response.ok) throw new Error('Failed to create client');
    return response.json();
  },

  async updateClient(id, formData) {
    const response = await fetch(`${API_BASE_URL}/clients/${id}`, {
      method: 'PUT',
      body: formData
    });
    if (!response.ok) throw new Error('Failed to update client');
    return response.json();
  },

  async deleteClient(id) {
    const response = await fetch(`${API_BASE_URL}/clients/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete client');
    return response.json();
  }
};

// Contacts API
export const contactService = {
  async submitContact(data) {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to submit contact');
    return response.json();
  },

  async getContacts(page = 1, limit = 20, status = '') {
    const url = `${API_BASE_URL}/contacts?page=${page}&limit=${limit}${status ? `&status=${status}` : ''}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch contacts');
    return response.json();
  },

  async updateContact(id, status) {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!response.ok) throw new Error('Failed to update contact');
    return response.json();
  },

  async deleteContact(id) {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete contact');
    return response.json();
  }
};

// Subscriptions API
export const subscriptionService = {
  async subscribe(email) {
    const response = await fetch(`${API_BASE_URL}/subscriptions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!response.ok) throw new Error('Failed to subscribe');
    return response.json();
  },

  async getSubscriptions(page = 1, limit = 50) {
    const response = await fetch(`${API_BASE_URL}/subscriptions?page=${page}&limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch subscriptions');
    return response.json();
  },

  async deleteSubscription(id) {
    const response = await fetch(`${API_BASE_URL}/subscriptions/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete subscription');
    return response.json();
  }
};
