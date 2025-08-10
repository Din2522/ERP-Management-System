import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ customer: '', amount: '', dueDate: '', status: 'pending' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/invoices').then(res => setInvoices(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.customer || !form.amount) { toast.error("Required fields missing"); return; }
      await axios.post('/api/invoices', form);
      setOpen(false);
      toast.success("Invoice added!");
      axios.get('/api/invoices').then(res => setInvoices(res.data));
    } catch { toast.error('Error adding invoice'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Invoice Management</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add Invoice</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Customer</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map(i => (
            <TableRow key={i._id}>
              <TableCell>{i.customer}</TableCell>
              <TableCell>{i.amount}</TableCell>
              <TableCell>{new Date(i.dueDate).toLocaleDateString()}</TableCell>
              <TableCell>{i.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Invoice</DialogTitle>
        <DialogContent>
          <TextField label="Customer" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, customer: e.target.value })} />
          <TextField label="Amount" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, amount: e.target.value })} />
          <TextField label="Due Date" type="date" fullWidth sx={{ my: 1 }} InputLabelProps={{ shrink: true }} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
          <TextField label="Status" select SelectProps={{ native: true }} fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
          </TextField>
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}