const BASE = 'https://dummyjson.com';

export const api = {
  async getUsers() {
    const res = await fetch(`${BASE}/users`);
    return res.json();
  },

  async login(username, password) {
    const res = await fetch(`${BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return res.json();
  },

  async getProfile(token) {
    const res = await fetch(`${BASE}/auth/me`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  }
};