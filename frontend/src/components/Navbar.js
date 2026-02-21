import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Smart Bengal
        </Typography>
        <Box>
          <Button
            color="inherit"
            component={RouterLink}
            to="/"
            startIcon={<HomeIcon />}
          >
            Home
          </Button>
          <Button
            color="inherit"
            component={RouterLink}
            to="/citizen"
            startIcon={<PersonIcon />}
          >
            Citizen Panel
          </Button>
          <Button
            color="inherit"
            component={RouterLink}
            to="/admin"
            startIcon={<AdminPanelSettingsIcon />}
          >
            Admin Panel
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
