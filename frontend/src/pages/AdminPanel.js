import React from 'react';
import { Container, Typography, Grid, Box } from '@mui/material';
import AdminDashboard from '../components/AdminDashboard';
import EnergyDashboard from '../components/EnergyDashboard';
import TrafficHeatmap from '../components/TrafficHeatmap';
import FloodPrediction from '../components/FloodPrediction';

function AdminPanel() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Admin Panel
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Monitor and manage all civic systems from a centralized dashboard
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <AdminDashboard />
        </Grid>
        <Grid item xs={12} md={6}>
          <EnergyDashboard />
        </Grid>
        <Grid item xs={12} md={6}>
          <FloodPrediction />
        </Grid>
        <Grid item xs={12}>
          <TrafficHeatmap />
        </Grid>
      </Grid>
    </Container>
  );
}

export default AdminPanel;
