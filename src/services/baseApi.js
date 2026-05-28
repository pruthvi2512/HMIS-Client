import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("hmis_token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Auth", "Patients", "Appointments", "Doctors", "Billing", "Inventory", "Nursing"],
  endpoints: () => ({}),
});
