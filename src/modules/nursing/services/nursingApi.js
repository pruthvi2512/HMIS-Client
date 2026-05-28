import api from "../../../services/api";

export function listNursingAssessments(params) {
  return api.get("/api/nursing/assessments", { params });
}

export function createNursingAssessment(payload) {
  return api.post("/api/nursing/assessments", payload);
}

export function updateAssessmentStep(id, stepNumber, payload) {
  return api.patch("/api/nursing/assessments//steps/", payload);
}

export function completeAssessment(id, payload) {
  return api.patch("/api/nursing/assessments//complete", payload);
}
