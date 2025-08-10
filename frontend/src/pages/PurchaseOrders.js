import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function PurchaseOrders() {
  const [orders, setOrders] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ supplier: '', product: '', quantity: '', price: '', status: 'pending' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/purchase-orders').then(res => setOrders(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.supplier || !form.product || !form.quantity) { toast.error("Required fields missing"); return; }
      await axios.post('/api/purchase-orders', form);
      setOpen(false);
      toast.success("Purchase order added!");
      axios.get('/api/purchase-orders').then(res => setOrders(res.data));
    } catch { toast.error('Error adding purchase order'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Purchase Orders</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add Purchase Order</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Supplier</TableCell>
            <TableCell>Product</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map(o => (
            <TableRow key={o._id}>
              <TableCell>{o.supplier}</TableCell>
              <TableCell>{o.product}</TableCell>
              <TableCell>{o.quantity}</TableCell>
              <TableCell>{o.price}</TableCell>
              <TableCell>{o.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Purchase Order</DialogTitle>
        <DialogContent>
          <TextField label="Supplier" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, supplier: e.target.value })} />
          <TextField label="Product" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, product: e.target.value })} />
          <TextField label="Quantity" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, quantity: e.target.value })} />
          <TextField label="Price" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, price: e.target.value })} />
          <TextField label="Status" select SelectProps={{ native: true }} fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="received">Received</option>
          </TextField>
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}