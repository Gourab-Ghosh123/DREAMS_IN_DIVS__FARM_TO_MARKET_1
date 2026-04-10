const API_BASE = '/api';

export const cropAPI = {
  list: async () => {
    const response = await fetch(`${API_BASE}/crops/`);
    return response.json();
  },
  get: async (id) => {
    const response = await fetch(`${API_BASE}/crops/${id}/`);
    return response.json();
  },
  create: async (data) => {
    const response = await fetch(`${API_BASE}/crops/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },
  update: async (id, data) => {
    const response = await fetch(`${API_BASE}/crops/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },
  delete: async (id) => {
    const response = await fetch(`${API_BASE}/crops/${id}/`, {
      method: 'DELETE'
    });
    return response.ok;
  }
};

export const historyAPI = {
  list: async () => {
    const response = await fetch(`${API_BASE}/history/`);
    return response.json();
  },
  create: async (data) => {
    const response = await fetch(`${API_BASE}/history/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};