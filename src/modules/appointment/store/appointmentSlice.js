import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { bookAppointment, cancelAppointment, listAppointments } from "../services/appointmentApi";

export const fetchAppointments = createAsyncThunk(
  "appointments/fetch",
  async (params, { rejectWithValue }) => {
    try {
      const res = await listAppointments(params);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

export const book = createAsyncThunk("appointments/book", async (payload, { rejectWithValue }) => {
  try {
    const res = await bookAppointment(payload);
    return res.data.appointment;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const cancel = createAsyncThunk("appointments/cancel", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const res = await cancelAppointment(id, payload);
    return res.data.appointment;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

const appointmentSlice = createSlice({
  name: "appointments",
  initialState: { loading: false, error: null, appointments: [], total: 0, page: 1, limit: 20 },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload.appointments;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch appointments";
      });
  },
});

export default appointmentSlice.reducer;

