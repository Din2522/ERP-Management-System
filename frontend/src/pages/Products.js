import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', SKU: '', price: '', stock: '', reorderLevel: '' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/products')
      .then(res => setProducts(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.title || !form.SKU || !form.price) { toast.error("Required fields missing"); return; }
      await axios.post('/api/products', form);
      setOpen(false);
      toast.success("Product added!");
      axios.get('/api/products')
        .then(res => setProducts(res.data));
    } catch (e) { toast.error('Error saving product'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Product Management</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add Product</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>SKU</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Reorder Level</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map(p => (
            <TableRow key={p._id}>
              <TableCell>{p.title}</TableCell>
              <TableCell>{p.SKU}</TableCell>
              <TableCell>{p.price}</TableCell>
              <TableCell>{p.stock}</TableCell>
              <TableCell>{p.reorderLevel}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Product</DialogTitle>
        <DialogContent>
          <TextField label="Title" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, title: e.target.value })} />
          <TextField label="SKU" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, SKU: e.target.value })} />
          <TextField label="Price" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, price: e.target.value })} />
          <TextField label="Stock" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, stock: e.target.value })} />
          <TextField label="Reorder Level" type="number" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, reorderLevel: e.target.value })} />
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}