import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createPatient, deletePatient, listPatients, updatePatient } from "../services/patientApi";

export const fetchPatients = createAsyncThunk("patients/fetch", async (params, { rejectWithValue }) => {
  try {
    const res = await listPatients(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const addPatient = createAsyncThunk("patients/add", async (payload, { rejectWithValue }) => {
  try {
    const res = await createPatient(payload);
    return res.data.patient;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const editPatient = createAsyncThunk("patients/edit", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const res = await updatePatient(id, payload);
    return res.data.patient;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const removePatient = createAsyncThunk("patients/remove", async (id, { rejectWithValue }) => {
  try {
    const res = await deletePatient(id);
    return res.data.patient;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

const patientSlice = createSlice({
  name: "patients",
  initialState: {
    loading: false,
    error: null,
    patients: [],
    total: 0,
    page: 1,
    limit: 20,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPatients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPatients.fulfilled, (state, action) => {
        state.loading = false;
        state.patients = action.payload.patients;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchPatients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch patients";
      });
  },
});

export default patientSlice.reducer;

