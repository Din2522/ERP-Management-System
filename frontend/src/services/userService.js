import axios from 'axios';

export async function loginUser(email, password) {
  const res = await axios.post('/api/users/login', { email, password });
  return res.data;
}