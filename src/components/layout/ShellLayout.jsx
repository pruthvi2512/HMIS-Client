import React from "react";
import { Box, Toolbar } from "@mui/material";
import { useOutlet } from "react-router-dom";
import useAppSelector from "../../hooks/useAppSelector";
import { selectAuth } from "../../context/auth/authSlice";
import AppHeader from "./AppHeader";
import Sidebar from "./Sidebar";
import { drawerWidth } from "./drawerWidth";

export default function ShellLayout() {
  const auth = useAppSelector(selectAuth);
  const outlet = useOutlet();

  return (
    <Box sx={{ display: "flex" }}>
      <AppHeader />
      <Sidebar role={auth.user?.role} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `0px`,
          width: `calc(100% - ${drawerWidth}px)`,
          p: 1,
        }}
      >
        <Toolbar />
        {outlet}
      </Box>
    </Box>
  );
}

