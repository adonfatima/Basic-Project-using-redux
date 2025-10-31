
import { createSlice } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit'; 



interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  // ...
}





const initialState: AuthState = {
  token: localStorage.getItem('token'), // Check for token on load
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,
};

// NOTE: In a real app, you would use createAsyncThunk for API calls here.
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<{ token: string }>) => {
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      localStorage.setItem('token', action.payload.token); // Store token
    },
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('token'); // Clear token
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;