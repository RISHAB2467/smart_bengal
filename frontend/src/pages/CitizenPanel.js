import React from 'react';
import { Container, Typography, Grid, Box } from '@mui/material';
import FloodPrediction from '../components/FloodPrediction';
import TrafficHeatmap from '../components/TrafficHeatmap';
import ComplaintForm from '../components/ComplaintForm';
import Leaderboard from '../components/Leaderboard';

function CitizenPanel() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Citizen Panel
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Access civic services, report issues, and contribute to your community
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <FloodPrediction />
        </Grid>
        <Grid item xs={12} md={6}>
          <ComplaintForm />
        </Grid>
        <Grid item xs={12}>
          <TrafficHeatmap />
        </Grid>
        <Grid item xs={12}>
          <Leaderboard />
        </Grid>
      </Grid>
    </Container>
  );
}

export default CitizenPanel;
