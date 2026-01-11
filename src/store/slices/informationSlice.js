import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { informationService } from '../../services/informationService';

// Async thunks
export const fetchBanner = createAsyncThunk(
  'information/fetchBanner',
  async (_, { rejectWithValue }) => {
    try {
      const response = await informationService.getBanner();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchServices = createAsyncThunk(
  'information/fetchServices',
  async (_, { rejectWithValue }) => {
    try {
      const response = await informationService.getServices();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  banners: [],
  services: [],
  loading: false,
  error: null,
};

const informationSlice = createSlice({
  name: 'information',
  initialState,
  reducers: {
    clearInformationError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Banner
      .addCase(fetchBanner.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBanner.fulfilled, (state, action) => {
        state.loading = false;
        state.banners = action.payload;
      })
      .addCase(fetchBanner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Services
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearInformationError } = informationSlice.actions;
export default informationSlice.reducer;
