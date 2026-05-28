import api from "../../../services/api";

export function listDoctors(params) {
  return api.get("/api/doctors", { params });
}

export function getDoctor(id) {
  return api.get(`/api/doctors/${id}`);
}

export function createDoctor(payload) {
  return api.post("/api/doctors", payload);
}

export function updateDoctor(id, payload) {
  return api.put(`/api/doctors/${id}`, payload);
}

export function deleteDoctor(id) {
  return api.delete(`/api/doctors/${id}`);
}

export function getDoctorAvailability(doctorId, date) {
  return api.get(`/api/doctors/${doctorId}/availability`, { params: { date } });
}

export function upsertDoctorAvailability(doctorId, payload) {
  return api.post(`/api/doctors/${doctorId}/availability`, payload);
}
