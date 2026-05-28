import { baseApi } from "./baseApi";

export const patientApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPatients: builder.query({
      query: (params = {}) => ({
        url: "/api/patients",
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          q: params.q || undefined,
          sortBy: params.sortBy || undefined,
          sortOrder: params.sortOrder || undefined,
        },
      }),
      providesTags: (result) =>
        result?.patients
          ? [
              ...result.patients.map((patient) => ({ type: "Patients", id: patient._id })),
              { type: "Patients", id: "LIST" },
            ]
          : [{ type: "Patients", id: "LIST" }],
    }),
    getPatient: builder.query({
      query: (id) => `/api/patients/${id}`,
      providesTags: (result, error, id) => [{ type: "Patients", id }],
    }),
    createPatient: builder.mutation({
      query: (payload) => ({
        url: "/api/patients",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "Patients", id: "LIST" }],
    }),
    updatePatient: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/api/patients/${id}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Patients", id },
        { type: "Patients", id: "LIST" },
      ],
    }),
    deletePatient: builder.mutation({
      query: (id) => ({
        url: `/api/patients/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Patients", id },
        { type: "Patients", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetPatientsQuery,
  useGetPatientQuery,
  useCreatePatientMutation,
  useUpdatePatientMutation,
  useDeletePatientMutation,
} = patientApi;
