import axios from 'axios';

const API_URL = '/api/notifications';

export const notificationAPI = {
  getAll: async () => {
    return await axios.get(API_URL);
  },

  markAsRead: async (id) => {
    return await axios.put(`${API_URL}/${id}/read`);
  },

  markAllAsRead: async () => {
    return await axios.put(`${API_URL}/read-all`);
  }
};
