import api from './api';

export const authService = {
  async register(payload) {
    let body = {};
    if (typeof payload === 'object' && payload !== null) {
      body = payload;
    } else {
      const [name, email, password, confirmPassword] = arguments;
      body = { name, email, password, confirmPassword };
    }
    const response = await api.post('/auth/register', body);
    return response.data;
  },

  async login(email, password) {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  async getMe() {
    const response = await api.get('/auth/me');
    return response.data;
  },

  async getProfile() {
    const response = await api.get('/user/profile');
    return response.data;
  },

  async updateProfile(profileData) {
    const response = await api.put('/user/profile', profileData);
    return response.data;
  },
};
