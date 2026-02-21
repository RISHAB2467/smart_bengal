import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, Box, CircularProgress, Chip } from '@mui/material';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../services/api';

function TrafficHeatmap() {
  const [trafficData, setTrafficData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrafficData();
    const interval = setInterval(fetchTrafficData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchTrafficData = async () => {
    try {
      const response = await api.get('/traffic/heatmap');
      setTrafficData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching traffic data:', error);
      setLoading(false);
    }
  };

  const getColor = (congestion) => {
    switch (congestion) {
      case 'high':
        return 'red';
      case 'medium':
        return 'orange';
      case 'low':
        return 'green';
      default:
        return 'blue';
    }
  };

  const getRadius = (intensity) => {
    return intensity * 500; // Scale radius based on intensity
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Live Traffic Heatmap
        </Typography>

        <Box sx={{ height: '500px', width: '100%' }}>
          <MapContainer
            center={[22.5726, 88.3639]}
            zoom={12}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {trafficData.map((point, index) => (
              <CircleMarker
                key={index}
                center={[point.lat, point.lng]}
                radius={getRadius(point.intensity)}
                fillColor={getColor(point.congestion)}
                color={getColor(point.congestion)}
                fillOpacity={0.5}
              >
                <Popup>
                  <strong>{point.location}</strong>
                  <br />
                  Congestion: <Chip label={point.congestion} size="small" />
                  <br />
                  Intensity: {(point.intensity * 100).toFixed(0)}%
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </Box>

        <Box mt={2}>
          <Typography variant="body2">
            Legend: 
            <Chip label="Low" size="small" sx={{ ml: 1, bgcolor: 'green', color: 'white' }} />
            <Chip label="Medium" size="small" sx={{ ml: 1, bgcolor: 'orange', color: 'white' }} />
            <Chip label="High" size="small" sx={{ ml: 1, bgcolor: 'red', color: 'white' }} />
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default TrafficHeatmap;
