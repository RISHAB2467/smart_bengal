import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Chip
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import api from '../services/api';

function FloodPrediction() {
  const [formData, setFormData] = useState({
    location: '',
    rainfall_mm: '',
    water_level_m: ''
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await api.get('/flood/alerts');
      setAlerts(response.data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/flood/predict', {
        location: formData.location,
        rainfall_mm: parseFloat(formData.rainfall_mm),
        water_level_m: parseFloat(formData.water_level_m)
      });

      setPrediction(response.data);
    } catch (error) {
      console.error('Error predicting flood:', error);
      alert('Error making prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk) => {
    if (risk?.includes('high')) return 'error';
    if (risk?.includes('medium')) return 'warning';
    return 'success';
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Flood Risk Prediction
        </Typography>

        {alerts.length > 0 && (
          <Box mb={2}>
            {alerts.map((alert, index) => (
              <Alert key={index} severity="warning" icon={<WarningAmberIcon />} sx={{ mb: 1 }}>
                <strong>{alert.location}</strong>: {alert.message}
              </Alert>
            ))}
          </Box>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Rainfall (mm)"
            type="number"
            value={formData.rainfall_mm}
            onChange={(e) => setFormData({ ...formData, rainfall_mm: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Water Level (m)"
            type="number"
            value={formData.water_level_m}
            onChange={(e) => setFormData({ ...formData, water_level_m: e.target.value })}
            margin="normal"
            required
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Predict Flood Risk'}
          </Button>
        </form>

        {prediction && (
          <Box mt={3}>
            <Alert severity={getRiskColor(prediction.prediction)}>
              <Typography variant="h6">
                Prediction: <Chip label={prediction.prediction} color={getRiskColor(prediction.prediction)} />
              </Typography>
              <Typography>Location: {prediction.location}</Typography>
              <Typography>Rainfall: {prediction.rainfall_mm} mm</Typography>
              <Typography>Water Level: {prediction.water_level_m} m</Typography>
            </Alert>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default FloodPrediction;
