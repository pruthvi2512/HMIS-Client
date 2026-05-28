import { baseApi } from "./baseApi";

export const inventoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInventoryItems: builder.query({
      query: (params = {}) => ({
        url: "/api/inventory/items",
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          category: params.category || undefined,
          q: params.q || undefined,
          sortBy: params.sortBy || undefined,
          sortOrder: params.sortOrder || undefined,
        },
      }),
      providesTags: (result) =>
        result?.items
          ? [
              ...result.items.map((item) => ({ type: "Inventory", id: item._id })),
              { type: "Inventory", id: "LIST" },
            ]
          : [{ type: "Inventory", id: "LIST" }],
    }),
    createInventoryItem: builder.mutation({
      query: (payload) => ({
        url: "/api/inventory/items",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "Inventory", id: "LIST" }],
    }),
    adjustInventoryItem: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/api/inventory/items/${id}/adjust`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Inventory", id },
        { type: "Inventory", id: "LIST" },
      ],
    }),
    getLowStockAlerts: builder.query({
      query: () => "/api/inventory/alerts/low-stock",
      providesTags: [{ type: "Inventory", id: "ALERTS" }],
    }),
  }),
});

export const {
  useGetInventoryItemsQuery,
  useCreateInventoryItemMutation,
  useAdjustInventoryItemMutation,
  useGetLowStockAlertsQuery,
} = inventoryApi;
