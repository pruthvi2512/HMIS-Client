import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adjustInventoryItem, createInventoryItem, getLowStockAlerts, listInventoryItems } from "../services/inventoryApi";

export const fetchInventoryItems = createAsyncThunk("inventory/fetch", async (params, { rejectWithValue }) => {
  try {
    const res = await listInventoryItems(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const addInventoryItem = createAsyncThunk("inventory/add", async (payload, { rejectWithValue }) => {
  try {
    const res = await createInventoryItem(payload);
    return res.data.item;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const adjustItem = createAsyncThunk("inventory/adjust", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const res = await adjustInventoryItem(id, payload);
    return res.data.item;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const fetchLowStockAlerts = createAsyncThunk("inventory/fetchAlerts", async (_, { rejectWithValue }) => {
  try {
    const res = await getLowStockAlerts();
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message });
  }
});

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    loading: false,
    error: null,
    items: [],
    alerts: [],
    total: 0,
    page: 1,
    limit: 20,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventoryItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventoryItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchInventoryItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch inventory items";
      })
      .addCase(fetchLowStockAlerts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLowStockAlerts.fulfilled, (state, action) => {
        state.loading = false;
        state.alerts = action.payload.alerts;
      })
      .addCase(fetchLowStockAlerts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch low stock alerts";
      });
  },
});

export default inventorySlice.reducer;
