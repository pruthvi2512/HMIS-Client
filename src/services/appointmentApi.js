import { baseApi } from "./baseApi";

export const appointmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAppointments: builder.query({
      query: (params = {}) => ({
        url: "/api/appointments",
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          date: params.date || undefined,
          doctorId: params.doctorId || undefined,
          patientId: params.patientId || undefined,
          status: params.status || undefined,
          sortBy: params.sortBy || undefined,
          sortOrder: params.sortOrder || undefined,
        },
      }),
      providesTags: (result) =>
        result?.appointments
          ? [
              ...result.appointments.map((appointment) => ({ type: "Appointments", id: appointment._id })),
              { type: "Appointments", id: "LIST" },
            ]
          : [{ type: "Appointments", id: "LIST" }],
    }),
    getAppointment: builder.query({
      query: (id) => `/api/appointments/${id}`,
      providesTags: (result, error, id) => [{ type: "Appointments", id }],
    }),
    bookAppointment: builder.mutation({
      query: (payload) => ({
        url: "/api/appointments",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [{ type: "Appointments", id: "LIST" }],
    }),
    updateAppointment: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/api/appointments/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Appointments", id },
        { type: "Appointments", id: "LIST" },
      ],
    }),
    cancelAppointment: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/api/appointments/${id}/cancel`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Appointments", id },
        { type: "Appointments", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAppointmentsQuery,
  useGetAppointmentQuery,
  useBookAppointmentMutation,
  useUpdateAppointmentMutation,
  useCancelAppointmentMutation,
} = appointmentApi;
