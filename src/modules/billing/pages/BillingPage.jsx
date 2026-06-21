import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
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
  Chip,
} from "@mui/material";
import { Add, Payment, Receipt } from "@mui/icons-material";
import { useGetPatientsQuery } from "../../../services/patientApi";
// import { useGetInvoicesByPatientQuery, useCreateInvoiceMutation, usePayInvoiceMutation, useGetBillingSummaryQuery } from "../../../services/billingApi";

const paymentMethods = ["Cash", "Card", "Insurance", "Bank Transfer"];

export default function BillingPage() {
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [openInvoiceDialog, setOpenInvoiceDialog] = useState(false);
  const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [invoiceForm, setInvoiceForm] = useState({
    patientId: "",
    items: [{ description: "", quantity: 1, unitPrice: 0, total: 0 }],
    discount: 0,
    tax: 0,
    notes: "",
  });
  const [paymentForm, setPaymentForm] = useState({
    amount: 0,
    method: "",
    notes: "",
  });

  const { data: patientsData } = useGetPatientsQuery({ page: 1, limit: 100 });
  const { data: summaryData } = useGetBillingSummaryQuery();
  const { data: invoicesData, isLoading: invoicesLoading, refetch: refetchInvoices } = useGetInvoicesByPatientQuery(selectedPatientId, { skip: !selectedPatientId });
  const [createInvoice, { isLoading: creating }] = useCreateInvoiceMutation();
  const [payInvoice, { isLoading: paying }] = usePayInvoiceMutation();

  const patients = patientsData?.patients || [];
  const invoices = invoicesData?.invoices || [];
  const summary = summaryData || {};

  const handleOpenInvoiceDialog = () => {
    setInvoiceForm({
      patientId: selectedPatientId,
      items: [{ description: "", quantity: 1, unitPrice: 0, total: 0 }],
      discount: 0,
      tax: 0,
      notes: "",
    });
    setOpenInvoiceDialog(true);
  };

  const handleCloseInvoiceDialog = () => {
    setOpenInvoiceDialog(false);
  };

  const handleOpenPaymentDialog = (invoice) => {
    setSelectedInvoice(invoice);
    setPaymentForm({
      amount: invoice.total - invoice.paidAmount,
      method: "",
      notes: "",
    });
    setOpenPaymentDialog(true);
  };

  const handleClosePaymentDialog = () => {
    setOpenPaymentDialog(false);
    setSelectedInvoice(null);
  };

  const handleAddItem = () => {
    setInvoiceForm((prev) => ({
      ...prev,
      items: [...prev.items, { description: "", quantity: 1, unitPrice: 0, total: 0 }],
    }));
  };

  const handleUpdateItem = (index, field, value) => {
    setInvoiceForm((prev) => {
      const newItems = [...prev.items];
      newItems[index] = { ...newItems[index], [field]: value };
      
      if (field === "quantity" || field === "unitPrice") {
        newItems[index].total = newItems[index].quantity * newItems[index].unitPrice;
      }
      
      return { ...prev, items: newItems };
    });
  };

  const handleRemoveItem = (index) => {
    setInvoiceForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const calculateSubtotal = () => {
    return invoiceForm.items.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discount = (subtotal * invoiceForm.discount) / 100;
    const tax = ((subtotal - discount) * invoiceForm.tax) / 100;
    return subtotal - discount + tax;
  };

  const handleSubmitInvoice = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...invoiceForm,
        subtotal: calculateSubtotal(),
        total: calculateTotal(),
      };
      await createInvoice(payload).unwrap();
      refetchInvoices();
      handleCloseInvoiceDialog();
    } catch (error) {
      console.error("Error creating invoice:", error);
    }
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    try {
      await payInvoice({ invoiceId: selectedInvoice._id, payload: paymentForm }).unwrap();
      refetchInvoices();
      handleClosePaymentDialog();
    } catch (error) {
      console.error("Error processing payment:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid": return "success";
      case "Partial": return "warning";
      case "Unpaid": return "error";
      default: return "default";
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" gutterBottom>
          Billing
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={3}>
          <Card sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="h6" color="primary">
              Total Revenue
            </Typography>
            <Typography variant="h4">
              ${summary.totalRevenue || 0}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="h6" color="success.main">
              Paid Invoices
            </Typography>
            <Typography variant="h4">
              {summary.paidInvoices || 0}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="h6" color="warning.main">
              Pending Payments
            </Typography>
            <Typography variant="h4">
              ${summary.pendingAmount || 0}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="h6" color="info.main">
              This Month
            </Typography>
            <Typography variant="h4">
              ${summary.monthlyRevenue || 0}
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Patient Selection */}
      <Card sx={{ p: 2, mb: 2 }}>
        <FormControl fullWidth>
          <InputLabel>Select Patient</InputLabel>
          <Select
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}
            label="Select Patient"
          >
            <MenuItem value="">Select a patient</MenuItem>
            {patients.map((patient) => (
              <MenuItem key={patient._id} value={patient._id}>
                {patient.firstName} {patient.lastName} ({patient.patientCode})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Card>

      {selectedPatientId && (
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">
            Invoices for {patients.find(p => p._id === selectedPatientId)?.firstName} {patients.find(p => p._id === selectedPatientId)?.lastName}
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenInvoiceDialog}
          >
            Create Invoice
          </Button>
        </Box>
      )}

      {selectedPatientId && (
        invoicesLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer component={Paper}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Invoice #</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Paid</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice._id} hover>
                    <TableCell>{invoice.invoiceNumber}</TableCell>
                    <TableCell>{new Date(invoice.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>${invoice.total?.toFixed(2)}</TableCell>
                    <TableCell>${invoice.paidAmount?.toFixed(2)}</TableCell>
                    <TableCell>
                      <Chip 
                        label={invoice.status} 
                        color={getStatusColor(invoice.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {invoice.status !== "Paid" && (
                        <IconButton
                          size="small"
                          onClick={() => handleOpenPaymentDialog(invoice)}
                          color="primary"
                        >
                          <Payment />
                        </IconButton>
                      )}
                      <IconButton
                        size="small"
                        onClick={() => {/* View invoice details */}}
                        color="info"
                      >
                        <Receipt />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                {invoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      No invoices found for this patient
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )
      )}

      {/* Create Invoice Dialog */}
      <Dialog open={openInvoiceDialog} onClose={handleCloseInvoiceDialog} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmitInvoice}>
          <DialogTitle>Create New Invoice</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>
                  Invoice Items
                </Typography>
                {invoiceForm.items.map((item, index) => (
                  <Card key={index} sx={{ p: 2, mb: 2 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={4}>
                        <TextField
                          label="Description"
                          value={item.description}
                          onChange={(e) => handleUpdateItem(index, "description", e.target.value)}
                          fullWidth
                          required
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          label="Quantity"
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleUpdateItem(index, "quantity", parseInt(e.target.value))}
                          fullWidth
                          required
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          label="Unit Price"
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => handleUpdateItem(index, "unitPrice", parseFloat(e.target.value))}
                          fullWidth
                          required
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          label="Total"
                          value={`$${item.total.toFixed(2)}`}
                          fullWidth
                          InputProps={{ readOnly: true }}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => handleRemoveItem(index)}
                          disabled={invoiceForm.items.length === 1}
                        >
                          Remove
                        </Button>
                      </Grid>
                    </Grid>
                  </Card>
                ))}
                <Button variant="outlined" onClick={handleAddItem}>
                  Add Item
                </Button>
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  label="Discount (%)"
                  type="number"
                  value={invoiceForm.discount}
                  onChange={(e) => setInvoiceForm(prev => ({ ...prev, discount: parseFloat(e.target.value) }))}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Tax (%)"
                  type="number"
                  value={invoiceForm.tax}
                  onChange={(e) => setInvoiceForm(prev => ({ ...prev, tax: parseFloat(e.target.value) }))}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Total"
                  value={`$${calculateTotal().toFixed(2)}`}
                  fullWidth
                  InputProps={{ readOnly: true }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Notes"
                  value={invoiceForm.notes}
                  onChange={(e) => setInvoiceForm(prev => ({ ...prev, notes: e.target.value }))}
                  fullWidth
                  multiline
                  rows={3}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseInvoiceDialog}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={creating}
            >
              {creating ? <CircularProgress size={20} /> : "Create Invoice"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={openPaymentDialog} onClose={handleClosePaymentDialog} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmitPayment}>
          <DialogTitle>Process Payment</DialogTitle>
          <DialogContent>
            {selectedInvoice && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1">
                  Invoice #{selectedInvoice.invoiceNumber}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total: ${selectedInvoice.total?.toFixed(2)} | 
                  Paid: ${selectedInvoice.paidAmount?.toFixed(2)} | 
                  Balance: ${(selectedInvoice.total - selectedInvoice.paidAmount)?.toFixed(2)}
                </Typography>
              </Box>
            )}
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  label="Payment Amount"
                  type="number"
                  value={paymentForm.amount}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, amount: parseFloat(e.target.value) }))}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth required>
                  <InputLabel>Payment Method</InputLabel>
                  <Select
                    value={paymentForm.method}
                    onChange={(e) => setPaymentForm(prev => ({ ...prev, method: e.target.value }))}
                    label="Payment Method"
                  >
                    {paymentMethods.map((method) => (
                      <MenuItem key={method} value={method}>
                        {method}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Notes"
                  value={paymentForm.notes}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, notes: e.target.value }))}
                  fullWidth
                  multiline
                  rows={2}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClosePaymentDialog}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={paying}
            >
              {paying ? <CircularProgress size={20} /> : "Process Payment"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
