import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { completeAssessment, createNursingAssessment, listNursingAssessments, updateAssessmentStep } from "../services/nursingApi";

export const fetchNursingAssessments = createAsyncThunk("nursing/fetch", async (params, { rejectWithValue }) => {
  try {
    const res = await listNursingAssessments(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const addNursingAssessment = createAsyncThunk("nursing/add", async (payload, { rejectWithValue }) => {
  try {
    const res = await createNursingAssessment(payload);
    return res.data.assessment;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const updateStep = createAsyncThunk("nursing/updateStep", async ({ id, stepNumber, payload }, { rejectWithValue }) => {
  try {
    const res = await updateAssessmentStep(id, stepNumber, payload);
    return res.data.assessment;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const complete = createAsyncThunk("nursing/complete", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const res = await completeAssessment(id, payload);
    return res.data.assessment;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

const nursingSlice = createSlice({
  name: "nursing",
  initialState: {
    loading: false,
    error: null,
    assessments: [],
    total: 0,
    page: 1,
    limit: 20,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNursingAssessments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNursingAssessments.fulfilled, (state, action) => {
        state.loading = false;
        state.assessments = action.payload.assessments;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchNursingAssessments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch nursing assessments";
      });
  },
});

export default nursingSlice.reducer;
