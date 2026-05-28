import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createDoctor, deleteDoctor, listDoctors, updateDoctor } from "../services/doctorApi";

export const fetchDoctors = createAsyncThunk("doctors/fetch", async (params, { rejectWithValue }) => {
  try {
    const res = await listDoctors(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const addDoctor = createAsyncThunk("doctors/add", async (payload, { rejectWithValue }) => {
  try {
    const res = await createDoctor(payload);
    return res.data.doctor;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const editDoctor = createAsyncThunk("doctors/edit", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const res = await updateDoctor(id, payload);
    return res.data.doctor;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const removeDoctor = createAsyncThunk("doctors/remove", async (id, { rejectWithValue }) => {
  try {
    const res = await deleteDoctor(id);
    return res.data.doctor;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

const doctorSlice = createSlice({
  name: "doctors",
  initialState: {
    loading: false,
    error: null,
    doctors: [],
    total: 0,
    page: 1,
    limit: 20,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.doctors = action.payload.doctors;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch doctors";
      });
  },
});

export default doctorSlice.reducer;
