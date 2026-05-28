import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAppSelector from "../hooks/useAppSelector";
import { selectAuth } from "../context/auth/authSlice";

export default function ProtectedRoute({ children, roles }) {
  const auth = useAppSelector(selectAuth);
  const location = useLocation();

  if (!auth?.token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && roles.length > 0) {
    const role = auth.user?.role;
    if (!role || !roles.includes(role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return children;
}

