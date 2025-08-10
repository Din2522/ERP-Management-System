import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function SalesOrders() {
  const [orders, setOrders] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ customer: '', product: '', quantity: '', price: '', status: 'pending' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/sales-orders').then(res => setOrders(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.customer || !form.product || !form.quantity) { toast.error("Required fields missing"); return; }
      await axios.post('/api/sales-orders', form);
      setOpen(false);
      toast.success("Sales order added!");
      axios.get('/api/sales-orders').then(res => setOrders(res.data));
    } catch { toast.error('Error adding sales order'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Sales Orders</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add Sales Order</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Customer</TableCell>
            <TableCell>Product</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map(o => (
            <TableRow key={o._id}>
              <TableCell>{o.customer}</TableCell>
              <TableCell>{o.product}</TableCell>
              <TableCell>{o.quantity}</TableCell>
              <TableCell>{o.price}</TableCell>
              <TableCell>{o.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Sales Order</DialogTitle>
        <DialogContent>
          <TextField label="Customer" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, customer: e.target.value })} />
          <TextField label="Product" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, product: e.target.value })} />
          <TextField label="Quantity" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, quantity: e.target.value })} />
          <TextField label="Price" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, price: e.target.value })} />
          <TextField label="Status" select SelectProps={{ native: true }} fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </TextField>
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}