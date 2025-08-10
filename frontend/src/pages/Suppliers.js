import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', contactPerson: '', email: '', phone: '', address: '' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/suppliers').then(res => setSuppliers(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.name || !form.email) { toast.error("Required fields missing"); return; }
      await axios.post('/api/suppliers', form);
      setOpen(false);
      toast.success("Supplier added!");
      axios.get('/api/suppliers').then(res => setSuppliers(res.data));
    } catch { toast.error('Error adding supplier'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Supplier Management</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add Supplier</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Contact Person</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Address</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {suppliers.map(s => (
            <TableRow key={s._id}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.contactPerson}</TableCell>
              <TableCell>{s.email}</TableCell>
              <TableCell>{s.phone}</TableCell>
              <TableCell>{s.address}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Supplier</DialogTitle>
        <DialogContent>
          <TextField label="Name" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, name: e.target.value })} />
          <TextField label="Contact Person" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, contactPerson: e.target.value })} />
          <TextField label="Email" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, email: e.target.value })} />
          <TextField label="Phone" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <TextField label="Address" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, address: e.target.value })} />
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}