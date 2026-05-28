import React, { useEffect, useState } from "react";
import { Box, Button, Card, CardContent, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../services/authApi";
import { setCredentials } from "../context/auth/authSlice";
import useAppSelector from "../hooks/useAppSelector";
import { selectAuth } from "../context/auth/authSlice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);

  const auth = useAppSelector(selectAuth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login, { isLoading, error }] = useLoginMutation();

  useEffect(() => {
    if (auth?.token) navigate("/dashboard");
  }, [auth?.token, navigate]);

  async function onSubmit(e) {
    e.preventDefault();
    setTouched(true);

    try {
      const result = await login({ email, password }).unwrap();
      dispatch(setCredentials(result));
      navigate("/dashboard");
    } catch {
      // error displayed from RTK Query hook
    }
  }

  const errorMessage = error?.data?.message || error?.error || auth?.error?.message || auth?.error;

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 10, p: 2 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Login
          </Typography>

          <Box component="form" onSubmit={onSubmit} sx={{ display: "grid", gap: 2, mt: 1 }}>
            <TextField
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              error={touched && !email}
              fullWidth
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              error={touched && !password}
              fullWidth
            />

            {errorMessage && (
              <Typography color="error" variant="body2">
                {errorMessage}
              </Typography>
            )}

            <Button variant="contained" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>

            <Button onClick={() => navigate("/register")} variant="text">
              Create account
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

