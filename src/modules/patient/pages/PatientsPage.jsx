import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Card,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useGetPatientsQuery } from "../../../services/patientApi";
import useAppSelector from "../../../hooks/useAppSelector";
import { selectAuth } from "../../../context/auth/authSlice";
import { debounce } from "../../../utils/debounce";

export default function PatientsPage() {
  const auth = useAppSelector(selectAuth);
  const [q, setQ] = useState("");
  const page = 1;
  const limit = 10;
  const [queryArg, setQueryArg] = useState({ q, page, limit });

  const debouncedFetch = useMemo(
    () =>
      debounce((nextArg) => {
        setQueryArg(nextArg);
      }, 400),
    []
  );

  useEffect(() => {
    debouncedFetch({ q, page, limit });
  }, [q, page, debouncedFetch]);

  const { data, isLoading } = useGetPatientsQuery(queryArg, { skip: !auth?.token });

  const patients = data?.patients || [];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Patients
      </Typography>

      <Card sx={{ p: 2, mb: 2 }}>
        <TextField
          label="Search (name / code)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          fullWidth
        />
      </Card>

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell>Patient Code</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>DOB</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {patients.map((p) => (
                <TableRow key={p._id} hover>
                  <TableCell>{p.patientCode || "-"}</TableCell>
                  <TableCell>
                    {p.firstName} {p.lastName}
                  </TableCell>
                  <TableCell>{p.dob ? new Date(p.dob).toLocaleDateString() : "-"}</TableCell>
                  <TableCell>{p.gender}</TableCell>
                  <TableCell>{p.phone || "-"}</TableCell>
                </TableRow>
              ))}
              {patients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No patients found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

