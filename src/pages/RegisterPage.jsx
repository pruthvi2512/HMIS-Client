import React, { useState } from "react";
import { Box, Button, Card, CardContent, MenuItem, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useRegisterMutation } from "../services/authApi";
import { setCredentials } from "../context/auth/authSlice";

const roles = ["Admin", "Doctor", "Nurse", "Staff"];

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Staff");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [register, { isLoading, error }] = useRegisterMutation();

  async function onSubmit(e) {
    e.preventDefault();
    setTouched(true);

    try {
      const result = await register({ fullName, email, password, role }).unwrap();
      dispatch(setCredentials(result));
      navigate("/dashboard");
    } catch {
      // handled by RTK Query error state
    }
  }

  const errorMessage = error?.data?.message || error?.error;

  return (
    <Box sx={{ maxWidth: 520, mx: "auto", mt: 10, p: 2 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Register
          </Typography>

          <Box component="form" onSubmit={onSubmit} sx={{ display: "grid", gap: 2, mt: 1 }}>
            <TextField
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              error={touched && !fullName}
            />
            <TextField
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              error={touched && !email}
            />
            <TextField select label="Role" value={role} onChange={(e) => setRole(e.target.value)} required>
              {roles.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Password"
              value={password}
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              required
              error={touched && !password}
            />

            {errorMessage && (
              <Typography color="error" variant="body2">
                {errorMessage}
              </Typography>
            )}

            <Button variant="contained" type="submit" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Create account"}
            </Button>

            <Button onClick={() => navigate("/login")} variant="text">
              Back to login
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

