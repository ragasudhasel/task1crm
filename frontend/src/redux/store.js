import { configureStore } from '@reduxjs/toolkit';
import interactionReducer from './interactionSlice';
import chatReducer from './chatSlice';
import userReducer from './userSlice';
import loadingReducer from './loadingSlice';

export const store = configureStore({
  reducer: {
    interaction: interactionReducer,
    chat: chatReducer,
    user: userReducer,
    loading: loadingReducer,
  },
});
