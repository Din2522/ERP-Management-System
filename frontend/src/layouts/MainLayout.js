import { Box } from '@mui/material';
import Sidebar from '../components/Sidebar';

export default function MainLayout({ children }) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <Sidebar />
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: 3, 
          mt: 8, 
          bgcolor: '#ffffff',
          borderRadius: 2,
          boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
          minHeight: 'calc(100vh - 64px)'
        }}
      >
        {children}
      </Box>
    </Box>
  );
}