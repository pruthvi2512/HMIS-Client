import { baseApi } from "./baseApi";

export const billingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBillingSummary: builder.query({
      query: () => "/api/billing/summary",
      providesTags: [{ type: "Billing", id: "SUMMARY" }],
    }),
    getInvoicesByPatient: builder.query({
      query: (patientId) => `/api/billing/${patientId}`,
      providesTags: (result, error, patientId) => [{ type: "Billing", id: `PATIENT_${patientId}` }],
    }),
    createInvoice: builder.mutation({
      query: (payload) => ({
        url: "/api/billing/invoices",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: (result, error, payload) => [
        { type: "Billing", id: "SUMMARY" },
        { type: "Billing", id: `PATIENT_${payload?.patientId}` },
      ],
    }),
    payInvoice: builder.mutation({
      query: ({ invoiceId, payload }) => ({
        url: `/api/billing/invoices/${invoiceId}/pay`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: [{ type: "Billing", id: "SUMMARY" }],
    }),
  }),
});

export const {
  useGetBillingSummaryQuery,
  useGetInvoicesByPatientQuery,
  useCreateInvoiceMutation,
  usePayInvoiceMutation,
} = billingApi;
