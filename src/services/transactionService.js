import apiClient from './api';

export const transactionService = {
  // Get Balance
  getBalance: async () => {
    const response = await apiClient.get('/balance');
    return response.data;
  },

  // Top Up
  topUp: async (amount) => {
    const response = await apiClient.post('/topup', {
      top_up_amount: amount,
    });
    return response.data;
  },

  // Transaction (Payment)
  transaction: async (serviceCode) => {
    const response = await apiClient.post('/transaction', {
      service_code: serviceCode,
    });
    return response.data;
  },

  // Get Transaction History
  getTransactionHistory: async (offset = 0, limit = 5) => {
    const response = await apiClient.get('/transaction/history', {
      params: { offset, limit },
    });
    return response.data;
  },
};
