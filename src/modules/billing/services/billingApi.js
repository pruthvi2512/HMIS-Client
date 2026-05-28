import api from "../../../services/api";

export function getBillingSummary() {
  return api.get("/api/billing/summary");
}

export function getInvoicesByPatient(patientId) {
  return api.get(`/api/billing/${patientId}`);
}

export function createInvoice(payload) {
  return api.post("/api/billing/invoices", payload);
}

export function payInvoice(invoiceId, payload) {
  return api.patch(`/api/billing/invoices/${invoiceId}/pay`, payload);
}
