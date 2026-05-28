import api from "../../../services/api";

export function listInventoryItems(params) {
  return api.get("/api/inventory/items", { params });
}

export function createInventoryItem(payload) {
  return api.post("/api/inventory/items", payload);
}

export function adjustInventoryItem(id, payload) {
  return api.patch(`/api/inventory/items/${id}/adjust`, payload);
}

export function getLowStockAlerts() {
  return api.get("/api/inventory/alerts/low-stock");
}
