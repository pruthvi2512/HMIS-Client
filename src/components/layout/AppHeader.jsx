import React from "react";
import { AppBar, Toolbar, IconButton, Typography, Box, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation, useNavigate } from "react-router-dom";
import useAppSelector from "../../hooks/useAppSelector";
import { selectAuth, logout } from "../../context/auth/authSlice";
import { useDispatch } from "react-redux";

export default function AppHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useAppSelector(selectAuth);

  const showBack = location.pathname !== "/dashboard" && location.pathname !== "/login" && location.pathname !== "/register";

  return (
    <AppBar position="fixed" elevation={0} sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
      <Toolbar>
        {showBack && (
          <IconButton color="inherit" edge="start" onClick={() => navigate(-1)} aria-label="back">
            <ArrowBackIcon />
          </IconButton>
        )}

        <Box sx={{ flexGrow: 1, ml: showBack ? 1 : 0 }}>
          <Typography variant="h6" component="div">
            HMIS App
          </Typography>
          <Typography variant="body2" color="inherit" sx={{ opacity: 0.85 }}>
            {auth.user ? `${auth.user.fullName} (${auth.user.role})` : "Hospital Management"}
          </Typography>
        </Box>

        {auth?.token && (
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={() => dispatch(logout())}
            sx={{ textTransform: "none" }}
          >
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}

