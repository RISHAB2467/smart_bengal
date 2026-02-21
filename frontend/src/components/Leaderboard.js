import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Box,
  CircularProgress
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import api from '../services/api';

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await api.get('/dashboard/leaderboard');
      setLeaderboard(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      setLoading(false);
    }
  };

  const getMedalColor = (rank) => {
    switch (rank) {
      case 1:
        return '#FFD700'; // Gold
      case 2:
        return '#C0C0C0'; // Silver
      case 3:
        return '#CD7F32'; // Bronze
      default:
        return '#999';
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          <EmojiEventsIcon sx={{ mr: 1 }} />
          Citizen Leaderboard
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Top citizens contributing to city improvement
        </Typography>

        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Rank</TableCell>
                <TableCell>Username</TableCell>
                <TableCell align="right">Points</TableCell>
                <TableCell align="right">Complaints Resolved</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaderboard.map((user) => (
                <TableRow key={user.rank}>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      {user.rank <= 3 ? (
                        <Avatar sx={{ bgcolor: getMedalColor(user.rank), width: 32, height: 32 }}>
                          {user.rank}
                        </Avatar>
                      ) : (
                        <Typography>{user.rank}</Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography fontWeight={user.rank <= 3 ? 'bold' : 'normal'}>
                      {user.username}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography fontWeight={user.rank <= 3 ? 'bold' : 'normal'}>
                      {user.points}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">{user.complaints_resolved}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default Leaderboard;
