import apiClient from './api';

export const profileService = {
  // Get Profile
  getProfile: async () => {
    const response = await apiClient.get('/profile');
    return response.data;
  },

  // Update Profile
  updateProfile: async (firstName, lastName) => {
    const response = await apiClient.put('/profile/update', {
      first_name: firstName,
      last_name: lastName,
    });
    return response.data;
  },

  // Update Profile Picture
  updateProfileImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await apiClient.put('/profile/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
