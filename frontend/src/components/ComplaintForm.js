import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
  Alert,
  CircularProgress
} from '@mui/material';
import api from '../services/api';

function ComplaintForm() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    priority: 'medium'
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const categories = [
    'infrastructure',
    'sanitation',
    'traffic',
    'drainage',
    'utilities',
    'public_safety',
    'environment',
    'planning',
    'public_space',
    'other'
  ];

  const priorities = ['low', 'medium', 'high', 'critical'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/complaints/', {
        ...formData,
        user_id: 1 // Mock user ID
      });

      console.log('Complaint submitted:', response.data);
      setSubmitted(true);
      
      // Reset form
      setTimeout(() => {
        setFormData({
          title: '',
          category: '',
          description: '',
          location: '',
          priority: 'medium'
        });
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Error submitting complaint:', error);
      alert('Error submitting complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Submit a Complaint
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Report issues in your area and earn points!
        </Typography>

        {submitted && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Complaint submitted successfully! You earned 10 points.
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            margin="normal"
            required
          >
            {categories.map((option) => (
              <MenuItem key={option} value={option}>
                {option.replace('_', ' ').toUpperCase()}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
            required
          />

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
            select
            label="Priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            margin="normal"
          >
            {priorities.map((option) => (
              <MenuItem key={option} value={option}>
                {option.toUpperCase()}
              </MenuItem>
            ))}
          </TextField>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Submit Complaint'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default ComplaintForm;
