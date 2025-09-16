import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Verifica si el usuario está autenticado (ejemplo: token en localStorage)
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  return (
  <AppBar position="fixed">
      <Toolbar disableGutters sx={{ justifyContent: 'center' }}>
        <Typography
          variant="h6"
          component="div"
          sx={{
            textAlign: 'center',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          RecipeBoxCloud
        </Typography>
        {isAuthenticated ? (
          <Box sx={{ display: 'flex', gap: 2, marginLeft: 4 }}>
            <Button color="inherit" component={Link} to="/favorites">Favoritos</Button>
            <Button color="inherit" component={Link} to="/my-recipes">Mis Recetas</Button>
            <Button color="inherit" component={Link} to="/create-recipe">Crear Receta</Button>
          </Box>
        ) : null}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
