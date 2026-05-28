import React from "react";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function UnauthorizedPage() {
  const navigate = useNavigate();
  return (
    <Box sx={{ maxWidth: 520, mx: "auto", mt: 10, p: 2 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Unauthorized
          </Typography>
          <Typography color="text.secondary">
            Your role does not have access to this page.
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Button variant="contained" onClick={() => navigate("/dashboard")}>
              Go to dashboard
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

