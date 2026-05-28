import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: localStorage.getItem("hmis_token") || null,
  user: null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.error = null;
      localStorage.setItem("hmis_token", action.payload.token);
    },
    setError(state, action) {
      state.error = action.payload;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.error = null;
      localStorage.removeItem("hmis_token");
    },
  },
});

export const { setCredentials, setError, logout } = authSlice.actions;
export const selectAuth = (state) => state.auth;
export default authSlice.reducer;

