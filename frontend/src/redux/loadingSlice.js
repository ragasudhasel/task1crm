import { createSlice } from '@reduxjs/toolkit';
export default createSlice({
  name: 'loading',
  initialState: { isLoading: false },
  reducers: {
    setLoading: (state, action) => { state.isLoading = action.payload; }
  }
}).reducer;
