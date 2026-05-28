import api from "../../../services/api";

export function listPatients(params) {
  return api.get("/api/patients", { params });
}

export function createPatient(payload) {
  return api.post("/api/patients", payload);
}

export function updatePatient(id, payload) {
  return api.put(`/api/patients/${id}`, payload);
}

export function deletePatient(id) {
  return api.delete(`/api/patients/${id}`);
}

