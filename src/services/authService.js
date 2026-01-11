import apiClient from './api';

export const authService = {
  // Registration
  register: async (email, firstName, lastName, password) => {
    const response = await apiClient.post('/registration', {
      email,
      first_name: firstName,
      last_name: lastName,
      password,
    });
    return response.data;
  },

  // Login
  login: async (email, password) => {
    const response = await apiClient.post('/login', {
      email,
      password,
    });
    if (response.data.data?.token) {
      localStorage.setItem('token', response.data.data.token);
    }
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};
