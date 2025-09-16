import React from 'react';
import { Button, Box, Typography, Paper } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ backgroundColor: 'transparent' }}>
      <Paper elevation={3} sx={{ padding: 4, maxWidth: 400, margin: 'auto' }}>
        <Typography variant="h4" align="center" gutterBottom>
          Bienvenido a RecipeBoxCloud
        </Typography>
        <Typography variant="body1" align="center" gutterBottom>
          Explora recetas públicas o inicia sesión para acceder a todas las funcionalidades.
        </Typography>
        <Box display="flex" flexDirection="column" gap={2} mt={4} alignItems="center">
          <Button variant="contained" color="primary" component={Link} to="/login" sx={{ width: '100%' }}>
            Iniciar Sesión
          </Button>
          <Button variant="outlined" color="primary" component={Link} to="/register" sx={{ width: '100%' }}>
            Registrarse
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Home;
