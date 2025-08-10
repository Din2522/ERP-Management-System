import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Toolbar, 
  Typography,
  Divider,
  Box
} from '@mui/material';
import { 
  Dashboard, 
  Inventory2, 
  People, 
  ShoppingCart, 
  Receipt, 
  Store, 
  Assignment, 
  LibraryBooks,
  Person
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../redux/Authcontext';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { text: 'Products', icon: <Inventory2 />, path: '/products' },
    { text: 'Customers', icon: <People />, path: '/customers' },
    { text: 'Suppliers', icon: <Store />, path: '/suppliers' },
    { text: 'Sales Orders', icon: <ShoppingCart />, path: '/sales-orders' },
    { text: 'Purchase Orders', icon: <Assignment />, path: '/purchase-orders' },
    { text: 'GRN', icon: <LibraryBooks />, path: '/grn' },
    { text: 'Invoices', icon: <Receipt />, path: '/invoices' },
  ];

  // Add Users menu item only for admin users
  if (user && user.role === 'admin') {
    menuItems.push({ text: 'Users', icon: <Person />, path: '/users' });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 260,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 260,
          boxSizing: 'border-box',
          bgcolor: '#2c3e50',
          color: '#ecf0f1',
          borderRight: '1px solid #34495e',
        },
      }}
    >
      <Toolbar>
        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
          ERP System
        </Typography>
      </Toolbar>
      <Divider sx={{ bgcolor: '#34495e' }} />
      <List sx={{ pt: 2 }}>
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.text} 
            onClick={() => navigate(item.path)}
            sx={{
              mb: 0.5,
              borderRadius: '0 24px 24px 0',
              mx: 1,
              bgcolor: location.pathname === item.path ? '#3498db' : 'transparent',
              '&:hover': {
                bgcolor: location.pathname === item.path ? '#2980b9' : '#34495e',
              },
            }}
          >
            <ListItemIcon sx={{ color: location.pathname === item.path ? '#ffffff' : '#bdc3c7' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.text} 
              sx={{ 
                '& .MuiListItemText-primary': {
                  fontWeight: location.pathname === item.path ? 600 : 400,
                  color: location.pathname === item.path ? '#ffffff' : '#ecf0f1',
                }
              }} 
            />
          </ListItem>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ bgcolor: '#34495e' }} />
      <List>
        <ListItem 
          button 
          onClick={handleLogout}
          sx={{
            mb: 1,
            mx: 1,
            borderRadius: '0 24px 24px 0',
            '&:hover': {
              bgcolor: '#e74c3c',
            },
          }}
        >
          <ListItemIcon sx={{ color: '#ecf0f1' }}>
            <Person />
          </ListItemIcon>
          <ListItemText 
            primary={`Logout (${user?.name})`} 
            sx={{ 
              '& .MuiListItemText-primary': {
                color: '#ecf0f1',
              }
            }} 
          />
        </ListItem>
      </List>
    </Drawer>
  );
}