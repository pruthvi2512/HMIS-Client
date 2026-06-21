import React from "react";
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import GroupsIcon from "@mui/icons-material/Groups";
import { useGetPatientsQuery } from "../services/patientApi";
import { useGetAppointmentsQuery } from "../services/appointmentApi";
// import { useGetBillingSummaryQuery } from "../services/billingApi";

function formatISODate(d = new Date()) {
  const yyyy = d.getFullYear();
  const mm = `${d.getMonth() + 1}`.padStart(2, "0");
  const dd = `${d.getDate()}`.padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function DashboardPage() {
  const today = formatISODate();
  const { data: patientsData, isLoading: patientsLoading } = useGetPatientsQuery({ page: 1, limit: 100 });
  const { data: apptData, isLoading: apptLoading } = useGetAppointmentsQuery({ date: today, page: 1, limit: 100 });
  // const { data: revenueData, isLoading: revenueLoading } = useGetBillingSummaryQuery();

  const loading = patientsLoading || apptLoading || revenueLoading;
  const appointments = apptData?.appointments || [];
  const upcomingPatients = appointments.slice(0, 5);
  const opScheduled = appointments.filter((a) => a.status === "scheduled").length;
  const opCompleted = appointments.filter((a) => a.status === "completed").length;
  const opCancelled = appointments.filter((a) => a.status === "cancelled").length;
  const totalOp = Math.max(opScheduled + opCompleted + opCancelled, 1);
  const metrics = {
    todayAppointments: apptData?.total || 0,
    totalAppointments: revenueData?.totalInvoices || apptData?.total || 0,
    totalPatients: patientsData?.total || patientsData?.patients?.length || 0,
    appointmentsToday: apptData?.total || 0,
  };
  const trendPoints = [42, 38, 45, 52, 48, 44, 50, 57, 53, 55, 60, 58];
  const maxTrend = Math.max(...trendPoints);
  const minTrend = Math.min(...trendPoints);
  const trendPath = trendPoints
    .map((value, index) => {
      const x = (index / (trendPoints.length - 1)) * 100;
      const y = 100 - ((value - minTrend) / (maxTrend - minTrend || 1)) * 100;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "none",
        mx: 0,
        p: { xs: 1, sm: 1.5, md: 2 },
      }}
    >
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ display: "grid", gap: 2.5, width: "100%" }}>
          <Box
            sx={{
              display: "grid",
              gap: 2.5,
              width: "100%",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
              },
            }}
          >
            <Card
              sx={{
                borderRadius: 3,
                color: "#fff",
                background: "linear-gradient(135deg, #6cc6ff 0%, #4ea6ff 100%)",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography fontSize={14}>Today&apos;s OPD Appointments</Typography>
                    <Typography variant="h4" fontWeight={700}>
                      {metrics.todayAppointments}
                    </Typography>
                  </Box>
                  <CalendarMonthIcon />
                </Stack>
              </CardContent>
            </Card>
            <Card
              sx={{
                borderRadius: 3,
                color: "#fff",
                background: "linear-gradient(135deg, #62d99f 0%, #40c784 100%)",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography fontSize={14}>Total OPD Appointments</Typography>
                    <Typography variant="h4" fontWeight={700}>
                      {metrics.totalAppointments}
                    </Typography>
                  </Box>
                  <EventAvailableIcon />
                </Stack>
              </CardContent>
            </Card>
            <Card
              sx={{
                borderRadius: 3,
                color: "#fff",
                background: "linear-gradient(135deg, #8a64ff 0%, #6f3ff5 100%)",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography fontSize={14}>Total OPD Patients</Typography>
                    <Typography variant="h4" fontWeight={700}>
                      {metrics.totalPatients}
                    </Typography>
                  </Box>
                  <GroupsIcon />
                </Stack>
              </CardContent>
            </Card>
          </Box>

          <Card sx={{ borderRadius: 3, width: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Appointment Trends
              </Typography>
              <Box sx={{ width: "100%", height: 220 }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
                  <path d={trendPath} fill="none" stroke="#4a8dff" strokeWidth="1.5" />
                </svg>
              </Box>
            </CardContent>
          </Card>

          <Box
            sx={{
              display: "grid",
              gap: 2.5,
              width: "100%",
              gridTemplateColumns: {
                xs: "1fr",
                xl: "repeat(2, minmax(0, 1fr))",
              },
            }}
          >
            <Card sx={{ borderRadius: 3, height: "100%" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  OPD Status
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", py: 1 }}>
                  <Box
                    sx={{
                      width: 160,
                      height: 160,
                      borderRadius: "50%",
                      background: `conic-gradient(
                        #4dabf7 0 ${(opScheduled / totalOp) * 100}%,
                        #ff8a65 ${(opScheduled / totalOp) * 100}% ${((opScheduled + opCompleted) / totalOp) * 100}%,
                        #ffd54f ${((opScheduled + opCompleted) / totalOp) * 100}% 100%
                      )`,
                      position: "relative",
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 26,
                        borderRadius: "50%",
                        bgcolor: "background.paper",
                      }}
                    />
                  </Box>
                </Box>
                <Stack direction="row" spacing={2.5} justifyContent="center" mt={1}>
                  <Typography variant="caption">● Scheduled ({opScheduled})</Typography>
                  <Typography variant="caption">● Completed ({opCompleted})</Typography>
                  <Typography variant="caption">● Cancelled ({opCancelled})</Typography>
                </Stack>
              </CardContent>
            </Card>
            <Card sx={{ borderRadius: 3, height: "100%" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Upcoming OPD Patients
                </Typography>
                <Stack spacing={1.2}>
                  {upcomingPatients.length > 0 ? (
                    upcomingPatients.map((appointment) => (
                      <Stack
                        key={appointment._id}
                        direction="row"
                        justifyContent="space-between"
                        sx={{ borderBottom: "1px solid", borderColor: "divider", pb: 1 }}
                      >
                        <Typography variant="body2" fontWeight={500}>
                          {appointment.patientId?.firstName} {appointment.patientId?.lastName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {appointment.startAt
                            ? new Date(appointment.startAt).toLocaleString([], {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "-"}
                        </Typography>
                      </Stack>
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No upcoming patients for today.
                    </Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Box>
      )}
    </Box>
  );
}

