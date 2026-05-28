import React from "react";
import { Drawer, Box, Toolbar, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import InventoryIcon from "@mui/icons-material/Inventory";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import MedicationIcon from "@mui/icons-material/Medication";
import HealingIcon from "@mui/icons-material/Healing";
import { useLocation, useNavigate } from "react-router-dom";

import { drawerWidth } from "./drawerWidth";

function navItemsForRole(role) {
  const base = [
    { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
    { label: "Patients", path: "/patients", icon: <PeopleIcon /> },
    { label: "Appointments", path: "/appointments", icon: <CalendarMonthIcon /> },
  ];

  switch (role) {
    case "Admin":
      return [
        ...base,
        { label: "Doctors", path: "/doctors", icon: <LocalHospitalIcon /> },
        { label: "Billing", path: "/billing", icon: <ReceiptLongIcon /> },
        { label: "Inventory", path: "/inventory", icon: <InventoryIcon /> },
        { label: "Nursing", path: "/nursing", icon: <MedicationIcon /> },
        { label: "IPD", path: "/ipd", icon: <HealingIcon /> },
      ];
    case "Doctor":
      return [
        ...base,
        { label: "Doctors", path: "/doctors", icon: <LocalHospitalIcon /> },
        { label: "OPD", path: "/opd", icon: <MedicationIcon /> },
        { label: "IPD", path: "/ipd", icon: <HealingIcon /> },
      ];
    case "Nurse":
      return [
        ...base,
        { label: "IPD", path: "/ipd", icon: <HealingIcon /> },
        { label: "Nursing", path: "/nursing", icon: <MedicationIcon /> },
      ];
    default:
      return [
        ...base,
        { label: "Billing", path: "/billing", icon: <ReceiptLongIcon /> },
        { label: "Inventory", path: "/inventory", icon: <InventoryIcon /> },
        { label: "Nursing", path: "/nursing", icon: <MedicationIcon /> },
      ];
  }
}

export default function Sidebar({ role }) {
  const location = useLocation();
  const navigate = useNavigate();
  const items = navItemsForRole(role);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        <List>
          {items.map((it) => {
            const selected = location.pathname === it.path;
            return (
              <ListItemButton
                key={it.path}
                selected={selected}
                onClick={() => navigate(it.path)}
              >
                <ListItemIcon>{it.icon}</ListItemIcon>
                <ListItemText primary={it.label} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
}

