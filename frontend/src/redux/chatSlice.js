import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const sendMessage = createAsyncThunk('chat/sendMessage', async (message) => {
  const response = await axios.post(`${API_URL}/chat`, { message });
  return { role: 'ai', text: response.data.response };
});

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    messages: [
      { role: 'ai', text: 'Hello! I am your AI CRM Assistant. How can I help you today?' }
    ],
    status: 'idle',
  },
  reducers: {
    addUserMessage: (state, action) => {
      state.messages.push({ role: 'user', text: action.payload });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.messages.push(action.payload);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.status = 'failed';
        state.messages.push({ role: 'ai', text: 'Error: Could not process request. Please check the backend terminal for API key errors.' });
      });
  },
});

export const { addUserMessage } = chatSlice.actions;
export default chatSlice.reducer;
