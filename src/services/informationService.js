import apiClient from './api';

export const informationService = {
  // Get Banner
  getBanner: async () => {
    const response = await apiClient.get('/banner');
    return response.data;
  },

  // Get Services
  getServices: async () => {
    const response = await apiClient.get('/services');
    return response.data;
  },
};
