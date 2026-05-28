import api from "../../../services/api";

export function listAppointments(params) {
  return api.get("/api/appointments", { params });
}

export function bookAppointment(payload) {
  return api.post("/api/appointments", payload);
}

export function cancelAppointment(id, payload) {
  return api.patch(`/api/appointments/${id}/cancel`, payload);
}

