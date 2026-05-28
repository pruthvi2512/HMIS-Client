import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import ShellLayout from "../components/layout/ShellLayout";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import UnauthorizedPage from "../pages/UnauthorizedPage";
import DashboardPage from "../pages/DashboardPage";
import PatientsPage from "../modules/patient/pages/PatientsPage";
import AppointmentsPage from "../modules/appointment/pages/AppointmentsPage";
import DoctorsPage from "../modules/doctor/pages/DoctorsPage";
import BillingPage from "../modules/billing/pages/BillingPage";
import InventoryPage from "../modules/inventory/pages/InventoryPage";
import NursingPage from "../modules/nursing/pages/NursingPage";
import IPDPage from "../modules/patient/pages/IPDPage";
import OPDPage from "../modules/patient/pages/OPDPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route element={<ProtectedRoute><ShellLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/nursing" element={<NursingPage />} />
        <Route path="/ipd" element={<IPDPage />} />
        <Route path="/opd" element={<OPDPage />} />
      </Route>
    </Routes>
  );
}

