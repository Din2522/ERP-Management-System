import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Typography, Dialog, DialogContent, DialogTitle, Select, MenuItem } from "@mui/material";
import axios from "axios";
import { useAuth } from '../redux/Authcontext';
import { toast, ToastContainer } from 'react-toastify';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'sales' });
  const { user } = useAuth();

  useEffect(() => {
    axios.get('/api/users').then(res => setUsers(res.data));
  }, [user]);

  const handleSave = async () => {
    try {
      if (!form.name || !form.email || !form.password) { toast.error("Required fields missing"); return; }
      await axios.post('/api/users', form);
      setOpen(false);
      toast.success("User added!");
      axios.get('/api/users').then(res => setUsers(res.data));
    } catch { toast.error('Error adding user'); }
  };

  return (
    <MainLayout>
      <ToastContainer />
      <Typography variant="h5" sx={{ mb: 2 }}>User Management</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>Add User</Button>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Created At</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map(u => (
            <TableRow key={u._id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.role}</TableCell>
              <TableCell>{new Date(u.createdAt).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add User</DialogTitle>
        <DialogContent>
          <TextField label="Name" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, name: e.target.value })} />
          <TextField label="Email" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, email: e.target.value })} />
          <TextField label="Password" type="password" fullWidth sx={{ my: 1 }} onChange={e => setForm({ ...form, password: e.target.value })} />
          <TextField
            select
            label="Role"
            fullWidth
            sx={{ my: 1 }}
            value={form.role}
            onChange={e => setForm({ ...form, role: e.target.value })}
          >
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="sales">Sales</MenuItem>
            <MenuItem value="purchase">Purchase</MenuItem>
            <MenuItem value="inventory">Inventory</MenuItem>
          </TextField>
          <Button onClick={handleSave} variant="contained" sx={{ mt: 2 }}>Save</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}