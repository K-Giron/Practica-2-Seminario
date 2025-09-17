import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Avatar, Tooltip } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

const Navbar = () => {
  const navigate = useNavigate();
  // Verifica si el usuario está autenticado
  const isAuthenticated = Boolean(localStorage.getItem('user'));
  const user = isAuthenticated ? JSON.parse(localStorage.getItem('user')) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <AppBar position="fixed" sx={{ background: 'linear-gradient(90deg, #ff9800 0%, #ff5722 100%)', boxShadow: 3 }}>
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton edge="start" color="inherit" sx={{ mr: 1 }}>
            <RestaurantMenuIcon fontSize="large" />
          </IconButton>
          <Typography variant="h5" component={Link} to="/" sx={{ color: 'white', textDecoration: 'none', fontWeight: 700, letterSpacing: 2 }}>
            RecipeBoxCloud
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button color="inherit" component={Link} to="/">Inicio</Button>
          {isAuthenticated && <Button color="inherit" component={Link} to="/favorites">Favoritos</Button>}
          {isAuthenticated && <Button color="inherit" component={Link} to="/my-recipes">Mis Recetas</Button>}
          {isAuthenticated && <Button color="inherit" component={Link} to="/create-recipe">Crear Receta</Button>}
          {!isAuthenticated && <Button color="inherit" component={Link} to="/login">Iniciar Sesión</Button>}
          {!isAuthenticated && <Button color="inherit" component={Link} to="/register">Registrarse</Button>}
          {isAuthenticated && (
            <Tooltip title={user?.username || ''}>
              <Avatar sx={{ bgcolor: '#fff', color: '#ff5722', ml: 2, fontWeight: 700 }}>
                {user?.username?.charAt(0).toUpperCase() || '?'}
              </Avatar>
            </Tooltip>
          )}
          {isAuthenticated && <Button color="inherit" onClick={handleLogout}>Cerrar Sesión</Button>}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
