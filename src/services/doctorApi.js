 import { baseApi } from "./baseApi";

export const doctorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDoctors: builder.query({
      query: (params = {}) => ({
        url: "/api/doctors",
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          specialty: params.specialty || undefined,
          q: params.q || undefined,
          sortBy: params.sortBy || undefined,
          sortOrder: params.sortOrder || undefined,
        },
      }),
      providesTags: (result) =>
        result?.doctors
          ? [
              ...result.doctors.map((doctor) => ({ type: "Doctors", id: doctor._id })),
              { type: "Doctors", id: "LIST" },
            ]
          : [{ type: "Doctors", id: "LIST" }],
    }),
    getDoctor: builder.query({
      query: (id) => `/api/doctors/${id}`,
      providesTags: (result, error, id) => [{ type: "Doctors", id }],
    }),
    getDoctorAvailability: builder.query({
      query: ({ doctorId, date }) => ({
        url: `/api/doctors/${doctorId}/availability`,
        params: { date },
      }),
      providesTags: (result, error, { doctorId }) => [{ type: "Doctors", id: `${doctorId}-availability` }],
    }),
    createDoctor: builder.mutation({
      query: (payload) => ({
        url: "/api/doctors",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "Doctors", id: "LIST" }],
    }),
    updateDoctor: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/api/doctors/${id}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Doctors", id },
        { type: "Doctors", id: "LIST" },
      ],
    }),
    deleteDoctor: builder.mutation({
      query: (id) => ({
        url: `/api/doctors/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Doctors", id },
        { type: "Doctors", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetDoctorsQuery,
  useGetDoctorQuery,
  useGetDoctorAvailabilityQuery,
  useLazyGetDoctorAvailabilityQuery,
  useCreateDoctorMutation,
  useUpdateDoctorMutation,
  useDeleteDoctorMutation,
} = doctorApi;
