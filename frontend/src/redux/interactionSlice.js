import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const fetchHistory = createAsyncThunk('interaction/fetchHistory', async () => {
  const response = await axios.get(`${API_URL}/history`);
  return response.data;
});

export const logInteraction = createAsyncThunk('interaction/logInteraction', async (data) => {
  const response = await axios.post(`${API_URL}/log`, data);
  return response.data;
});

const interactionSlice = createSlice({
  name: 'interaction',
  initialState: {
    history: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.history = action.payload;
        state.status = 'succeeded';
      })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.history.unshift(action.payload);
      });
  },
});

export default interactionSlice.reducer;
