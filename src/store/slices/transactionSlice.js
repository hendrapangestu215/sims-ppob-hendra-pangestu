import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { transactionService } from '../../services/transactionService';

// Async thunks
export const fetchBalance = createAsyncThunk(
  'transaction/fetchBalance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await transactionService.getBalance();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const topUp = createAsyncThunk(
  'transaction/topUp',
  async (amount, { rejectWithValue }) => {
    try {
      const response = await transactionService.topUp(amount);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const makeTransaction = createAsyncThunk(
  'transaction/makeTransaction',
  async (serviceCode, { rejectWithValue }) => {
    try {
      const response = await transactionService.transaction(serviceCode);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchTransactionHistory = createAsyncThunk(
  'transaction/fetchHistory',
  async ({ offset = 0, limit = 5 }, { rejectWithValue }) => {
    try {
      const response = await transactionService.getTransactionHistory(offset, limit);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  balance: null,
  history: [],
  loading: false,
  error: null,
  hasMore: true,
};

const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    clearTransactionError: (state) => {
      state.error = null;
    },
    resetHistory: (state) => {
      state.history = [];
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Balance
      .addCase(fetchBalance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBalance.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload;
      })
      .addCase(fetchBalance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Top Up
      .addCase(topUp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(topUp.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload;
      })
      .addCase(topUp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Make Transaction
      .addCase(makeTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(makeTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload;
      })
      .addCase(makeTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch History
      .addCase(fetchTransactionHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionHistory.fulfilled, (state, action) => {
        state.loading = false;
        const newRecords = action.payload.records || [];
        state.history = [...state.history, ...newRecords];
        state.hasMore = newRecords.length > 0;
      })
      .addCase(fetchTransactionHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTransactionError, resetHistory } = transactionSlice.actions;
export default transactionSlice.reducer;
