import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createInvoice, getBillingSummary, getInvoicesByPatient, payInvoice } from "../services/billingApi";

export const fetchBillingSummary = createAsyncThunk("billing/fetchSummary", async (_, { rejectWithValue }) => {
  try {
    const res = await getBillingSummary();
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const fetchInvoicesByPatient = createAsyncThunk("billing/fetchByPatient", async (patientId, { rejectWithValue }) => {
  try {
    const res = await getInvoicesByPatient(patientId);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const addInvoice = createAsyncThunk("billing/add", async (payload, { rejectWithValue }) => {
  try {
    const res = await createInvoice(payload);
    return res.data.invoice;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const pay = createAsyncThunk("billing/pay", async ({ invoiceId, payload }, { rejectWithValue }) => {
  try {
    const res = await payInvoice(invoiceId, payload);
    return res.data.invoice;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

const billingSlice = createSlice({
  name: "billing",
  initialState: {
    loading: false,
    error: null,
    summary: null,
    invoices: [],
    total: 0,
    page: 1,
    limit: 20,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBillingSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBillingSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })
      .addCase(fetchBillingSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch billing summary";
      })
      .addCase(fetchInvoicesByPatient.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInvoicesByPatient.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload.invoices || [];
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 20;
      })
      .addCase(fetchInvoicesByPatient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch invoices";
      });
  },
});

export default billingSlice.reducer;
