import React from 'react';
import { Container, Typography, Grid, Card, CardContent, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FloodIcon from '@mui/icons-material/Flood';
import BoltIcon from '@mui/icons-material/Bolt';
import TrafficIcon from '@mui/icons-material/Traffic';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

function Home() {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Flood Prediction',
      description: 'ML-based flood risk assessment and early warning system',
      icon: <FloodIcon sx={{ fontSize: 60 }} />,
      color: '#1976d2'
    },
    {
      title: 'Energy Management',
      description: 'Real-time energy consumption monitoring and demand forecasting',
      icon: <BoltIcon sx={{ fontSize: 60 }} />,
      color: '#ffa726'
    },
    {
      title: 'Traffic Monitoring',
      description: 'Live traffic heatmap and congestion analysis',
      icon: <TrafficIcon sx={{ fontSize: 60 }} />,
      color: '#66bb6a'
    },
    {
      title: 'Complaint System',
      description: 'Citizen complaint tracking with gamification',
      icon: <ReportProblemIcon sx={{ fontSize: 60 }} />,
      color: '#ef5350'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box textAlign="center" mb={6}>
        <Typography variant="h2" component="h1" gutterBottom>
          Smart Bengal
        </Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Intelligent Civic Management Platform
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Empowering citizens and administrators through data-driven insights
        </Typography>
        
        <Box mt={3}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/citizen')}
            sx={{ mr: 2 }}
          >
            Citizen Portal
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/admin')}
          >
            Admin Portal
          </Button>
        </Box>
      </Box>

      <Grid container spacing={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ height: '100%', '&:hover': { boxShadow: 6 } }}>
              <CardContent>
                <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                  <Box color={feature.color} mb={2}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h2" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box mt={6} textAlign="center">
        <Typography variant="h5" gutterBottom>
          About Smart Bengal
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Smart Bengal integrates cutting-edge machine learning algorithms with real-time data
          to provide actionable insights for urban management. Our platform helps predict floods,
          optimize energy consumption, manage traffic flow, and streamline citizen complaints.
        </Typography>
      </Box>
    </Container>
  );
}

export default Home;
