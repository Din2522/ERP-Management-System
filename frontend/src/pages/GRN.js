import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function GRN() {
  const [grns, setGrns] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ supplier: '', items: '', receivedDate: '', status: 'received' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/grn').then(res => setGrns(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.supplier || !form.items) { toast.error("Required fields missing"); return; }
      await axios.post('/api/grn', form);
      setOpen(false);
      toast.success("GRN added!");
      axios.get('/api/grn').then(res => setGrns(res.data));
    } catch { toast.error('Error adding GRN'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>Goods Received Notes</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add GRN</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Supplier</TableCell>
            <TableCell>Items</TableCell>
            <TableCell>Received Date</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {grns.map(g => (
            <TableRow key={g._id}>
              <TableCell>{g.supplier}</TableCell>
              <TableCell>{g.items}</TableCell>
              <TableCell>{new Date(g.receivedDate).toLocaleDateString()}</TableCell>
              <TableCell>{g.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add GRN</DialogTitle>
        <DialogContent>
          <TextField label="Supplier" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, supplier: e.target.value })} />
          <TextField label="Items" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, items: e.target.value })} />
          <TextField label="Received Date" type="date" fullWidth sx={{ my: 1 }} InputLabelProps={{ shrink: true }} onChange={e => setForm({ ...form, receivedDate: e.target.value })} />
          <TextField label="Status" select SelectProps={{ native: true }} fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="received">Received</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </TextField>
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}