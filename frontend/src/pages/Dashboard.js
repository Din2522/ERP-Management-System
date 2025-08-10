import MainLayout from '../layouts/MainLayout';
import { Typography, Grid, Paper, Card, CardContent, Box } from '@mui/material';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Legend
} from 'recharts';
import { 
  Inventory, 
  People, 
  ShoppingCart, 
  AttachMoney
} from '@mui/icons-material';

const data = [
  { name: 'Products', value: 24, color: '#3498db' },
  { name: 'Customers', value: 15, color: '#2ecc71' },
  { name: 'Orders', value: 10, color: '#e74c3c' }
];

const barData = [
  { name: 'Jan', sales: 5, revenue: 2400 },
  { name: 'Feb', sales: 8, revenue: 3800 },
  { name: 'Mar', sales: 6, revenue: 2900 },
  { name: 'Apr', sales: 12, revenue: 5200 },
  { name: 'May', sales: 9, revenue: 4100 },
  { name: 'Jun', sales: 15, revenue: 6800 }
];

const summaryCards = [
  { title: 'Total Products', value: '142', icon: <Inventory sx={{ fontSize: 40 }} />, color: '#3498db' },
  { title: 'Total Customers', value: '86', icon: <People sx={{ fontSize: 40 }} />, color: '#2ecc71' },
  { title: 'Sales Orders', value: '54', icon: <ShoppingCart sx={{ fontSize: 40 }} />, color: '#e74c3c' },
  { title: 'Monthly Revenue', value: '$12,450', icon: <AttachMoney sx={{ fontSize: 40 }} />, color: '#f39c12' }
];

export default function Dashboard() {
  return (
    <MainLayout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="subtitle1" sx={{ color: '#7f8c8d' }}>
          Welcome to your ERP management system
        </Typography>
      </Box>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summaryCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card 
              sx={{ 
                height: '100%', 
                borderRadius: 3, 
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                border: 'none',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                }
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c3e50', mb: 1 }}>
                      {card.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: card.color }}>
                      {card.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: card.color }}>
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper 
            sx={{ 
              p: 3, 
              borderRadius: 3, 
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              height: '100%'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c3e50', mb: 2 }}>
              Summary Distribution
            </Typography>
            <PieChart width={400} height={300}>
              <Pie 
                data={data} 
                dataKey="value" 
                nameKey="name" 
                cx="50%" 
                cy="50%" 
                outerRadius={100} 
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: 8, 
                  border: 'none', 
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                }} 
              />
            </PieChart>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper 
            sx={{ 
              p: 3, 
              borderRadius: 3, 
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              height: '100%'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c3e50', mb: 2 }}>
              Monthly Performance
            </Typography>
            <BarChart width={400} height={300} data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: 8, 
                  border: 'none', 
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                }} 
              />
              <Legend />
              <Bar dataKey="sales" fill="#3498db" name="Sales Orders" />
              <Bar dataKey="revenue" fill="#2ecc71" name="Revenue ($)" />
            </BarChart>
          </Paper>
        </Grid>
      </Grid>
    </MainLayout>
  );
}