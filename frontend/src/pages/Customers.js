import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/customers').then(res => setCustomers(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.name || !form.email) { toast.error("Required fields missing"); return; }
      await axios.post('/api/customers', form);
      setOpen(false);
      toast.success("Customer added!");
      axios.get('/api/customers').then(res => setCustomers(res.data));
    } catch { toast.error('Error adding customer'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Customer Management</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add Customer</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Address</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {customers.map(c => (
            <TableRow key={c._id}>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.email}</TableCell>
              <TableCell>{c.phone}</TableCell>
              <TableCell>{c.address}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Customer</DialogTitle>
        <DialogContent>
          <TextField label="Name" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, name: e.target.value })} />
          <TextField label="Email" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, email: e.target.value })} />
          <TextField label="Phone" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <TextField label="Address" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, address: e.target.value })} />
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}