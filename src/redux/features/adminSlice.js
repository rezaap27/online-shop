import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isAdmin: false,
  username: "",
  loading: false,
  error: null,
};

export const adminLogin = createAsyncThunk(
  "adminLogin/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await fetch("http://localhost:8001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.error);
      }

      localStorage.setItem("adminToken", data.token);
      return { username: data.username, token: data.token };
    } catch (error) {
      return rejectWithValue("Network error - Is the server running?");
    }
  },
);

const adminSlice = createSlice({
  name: "adminLogin",
  initialState,
  reducers: {
    adminLogout: (state) => {
      state.isAdmin = false;
      state.username = "";
      state.error = null;
      localStorage.removeItem("adminToken");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.isAdmin = true;
        state.username = action.payload.username;
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.isAdmin = false;
        state.error = action.payload;
      });
  },
});

export const { adminLogout, clearError } = adminSlice.actions;
export const selectIsAdmin = (state) => state.adminLogin.isAdmin;
export const selectAdminUsername = (state) => state.adminLogin.username;
export const selectAdminLoading = (state) => state.adminLogin.loading;
export const selectAdminError = (state) => state.adminLogin.error;

export default adminSlice.reducer;
