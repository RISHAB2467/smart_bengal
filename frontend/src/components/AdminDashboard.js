import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip
} from '@mui/material';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import api from '../services/api';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [overviewRes, analyticsRes] = await Promise.all([
        api.get('/dashboard/overview'),
        api.get('/dashboard/analytics')
      ]);

      setOverview(overviewRes.data);
      setAnalytics(analyticsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  const complaintStatusData = {
    labels: ['Pending', 'In Progress', 'Resolved'],
    datasets: [{
      data: [
        overview?.complaints?.pending || 0,
        overview?.complaints?.in_progress || 0,
        overview?.complaints?.resolved || 0
      ],
      backgroundColor: ['#ff6384', '#36a2eb', '#4bc0c0']
    }]
  };

  const categoryData = {
    labels: analytics?.complaints_by_category?.map(c => c.category) || [],
    datasets: [{
      label: 'Complaints',
      data: analytics?.complaints_by_category?.map(c => c.count) || [],
      backgroundColor: '#36a2eb'
    }]
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Statistics Cards */}
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Total Complaints</Typography>
              <Typography variant="h4">{overview?.complaints?.total || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Active Flood Alerts</Typography>
              <Typography variant="h4">{overview?.flood_alerts?.active || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Energy Demand</Typography>
              <Typography variant="h4">{overview?.energy?.current_demand_mw || 0} MW</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Active Users</Typography>
              <Typography variant="h4">{overview?.citizen_engagement?.active_users || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Charts */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Complaint Status Distribution</Typography>
              <Doughnut data={complaintStatusData} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Complaints by Category</Typography>
              <Bar data={categoryData} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default AdminDashboard;
