import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  CircularProgress
} from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import api from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function EnergyDashboard() {
  const [currentData, setCurrentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchCurrentData();
    fetchHistory();
  }, []);

  const fetchCurrentData = async () => {
    try {
      const response = await api.get('/energy/current');
      setCurrentData(response.data);
    } catch (error) {
      console.error('Error fetching energy data:', error);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await api.get('/energy/history');
      const history = response.data.slice(0, 24); // Last 24 hours

      const chartData = {
        labels: history.map(h => new Date(h.timestamp).getHours() + ':00'),
        datasets: [
          {
            label: 'Consumption (kWh)',
            data: history.map(h => h.consumption_kwh),
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
          },
          {
            label: 'Demand (MW)',
            data: history.map(h => h.demand_mw * 100), // Scale for visibility
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
          }
        ]
      };

      setChartData(chartData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching history:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Energy Dashboard
        </Typography>

        {currentData && (
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={4}>
              <Box p={2} bgcolor="primary.light" borderRadius={2}>
                <Typography variant="h6" color="white">Total Consumption</Typography>
                <Typography variant="h4" color="white">
                  {currentData.total_consumption_kwh?.toLocaleString()} kWh
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box p={2} bgcolor="secondary.light" borderRadius={2}>
                <Typography variant="h6" color="white">Current Demand</Typography>
                <Typography variant="h4" color="white">
                  {currentData.total_demand_mw} MW
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box p={2} bgcolor="success.light" borderRadius={2}>
                <Typography variant="h6" color="white">Generation</Typography>
                <Typography variant="h4" color="white">
                  {currentData.total_generation_mw} MW
                </Typography>
              </Box>
            </Grid>
          </Grid>
        )}

        {chartData && (
          <Box>
            <Typography variant="h6" gutterBottom>24-Hour Trend</Typography>
            <Line
              data={chartData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                  title: {
                    display: true,
                    text: 'Energy Consumption & Demand'
                  }
                }
              }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default EnergyDashboard;
