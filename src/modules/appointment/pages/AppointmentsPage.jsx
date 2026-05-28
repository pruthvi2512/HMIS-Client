import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CircularProgress,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  useBookAppointmentMutation,
  useCancelAppointmentMutation,
  useGetAppointmentsQuery,
} from "../../../services/appointmentApi";
import { useGetDoctorsQuery, useLazyGetDoctorAvailabilityQuery } from "../../../services/doctorApi";
import { useGetPatientsQuery } from "../../../services/patientApi";

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = `${d.getMonth() + 1}`.padStart(2, "0");
  const dd = `${d.getDate()}`.padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function AppointmentsPage() {
  const [date, setDate] = useState(todayISO());
  const [doctorId, setDoctorId] = useState("");
  const [patientId, setPatientId] = useState("");

  const [slots, setSlots] = useState([]);
  const [slotStartTime, setSlotStartTime] = useState("");
  const [slotDurationMinutes, setSlotDurationMinutes] = useState(30);

  const { data: doctorsData } = useGetDoctorsQuery({ page: 1, limit: 100 });
  const { data: patientsData } = useGetPatientsQuery({ page: 1, limit: 100 });
  const { data: appointmentsData, isLoading: appointmentsLoading, refetch: refetchAppointments } = useGetAppointmentsQuery({ date, page: 1, limit: 50 });
  const [getDoctorAvailability] = useLazyGetDoctorAvailabilityQuery();
  const [bookAppointment, { isLoading: booking }] = useBookAppointmentMutation();
  const [cancelAppointment, { isLoading: cancelling }] = useCancelAppointmentMutation();

  const doctors = doctorsData?.doctors || [];
  const patients = patientsData?.patients || [];
  const appointments = appointmentsData?.appointments || [];

  useEffect(() => {
    if (!doctorId) return;

    getDoctorAvailability({ doctorId, date })
      .unwrap()
      .then((response) => {
        const nextSlots = response?.availability?.slots || [];
        setSlots(nextSlots);
        if (nextSlots.length > 0) {
          setSlotStartTime(nextSlots[0].startTime);
          setSlotDurationMinutes(nextSlots[0].durationMinutes);
        } else {
          setSlotStartTime("");
        }
      })
      .catch(() => {
        setSlots([]);
        setSlotStartTime("");
      });
  }, [doctorId, date, getDoctorAvailability]);

  async function submitBooking(e) {
    e.preventDefault();
    await bookAppointment({
      doctorId,
      patientId,
      startAt: `${date}T${slotStartTime}`,
      durationMinutes: slotDurationMinutes,
      type: "OPD",
    }).unwrap();

    refetchAppointments();
  }

  async function handleCancel(id) {
    await cancelAppointment({ id, payload: { cancelNote: "Cancelled by user" } }).unwrap();
    refetchAppointments();
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Appointments
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8} lg={8}>
          <Card sx={{ p: 2 }}>
            <Box component="form" onSubmit={submitBooking} sx={{ display: "grid", gap: 2 }}>
              <TextField
                type="date"
                label="Date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />

              <FormControl fullWidth>
                <InputLabel id="doctorId-label">Doctor</InputLabel>
                <Select
                  labelId="doctorId-label"
                  value={doctorId}
                  label="Doctor"
                  onChange={(e) => {
                    const nextDoctorId = e.target.value;
                    setDoctorId(nextDoctorId);
                    if (!nextDoctorId) {
                      setSlots([]);
                      setSlotStartTime("");
                    }
                  }}
                  fullWidth
                >
                  {doctors.map((d) => (
                    <MenuItem key={d._id} value={d._id}>
                      {d.firstName} {d.lastName} ({d.specialty})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel id="patientId-label">Patient</InputLabel>
                <Select
                  labelId="patientId-label"
                  value={patientId}
                  label="Patient"
                  onChange={(e) => setPatientId(e.target.value)}
                  fullWidth
                >
                  {patients.map((p) => (
                    <MenuItem key={p._id} value={p._id}>
                      {p.firstName} {p.lastName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel id="slot-label">Available Slots</InputLabel>
                <Select
                  labelId="slot-label"
                  value={slotStartTime ? `${slotStartTime}|${slotDurationMinutes}` : ""}
                  label="Available Slots"
                  onChange={(e) => {
                    const [start, dur] = String(e.target.value).split("|");
                    setSlotStartTime(start);
                    setSlotDurationMinutes(Number(dur));
                  }}
                  disabled={slots.length === 0}
                  fullWidth
                >
                  {slots.map((s) => (
                    <MenuItem key={`${s.startTime}|${s.durationMinutes}`} value={`${s.startTime}|${s.durationMinutes}`}>
                      {s.startTime} ({s.durationMinutes} min)
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="contained"
                type="submit"
                disabled={booking || !doctorId || !patientId || !slotStartTime}
              >
                Book
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          {appointmentsLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer component={Paper}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Time</TableCell>
                    <TableCell>Doctor</TableCell>
                    <TableCell>Patient</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {appointments.map((a) => (
                    <TableRow key={a._id} hover>
                      <TableCell>
                        {a.startAt
                          ? new Date(a.startAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                          : "-"}
                      </TableCell>
                      <TableCell>
                        {a.doctorId?.firstName} {a.doctorId?.lastName}
                      </TableCell>
                      <TableCell>
                        {a.patientId?.firstName} {a.patientId?.lastName}
                      </TableCell>
                      <TableCell>{a.status}</TableCell>
                      <TableCell align="right">
                        {a.status === "scheduled" && (
                          <Button size="small" color="error" onClick={() => handleCancel(a._id)} disabled={cancelling}>
                            Cancel
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  {appointments.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center">
                        No appointments for this date
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}

