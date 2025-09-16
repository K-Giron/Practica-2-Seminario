import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          RecipeBoxCloud
        </Typography>
        <Button color="inherit" component={Link} to="/">Inicio</Button>
        <Button color="inherit" component={Link} to="/login">Login</Button>
        <Button color="inherit" component={Link} to="/register">Registro</Button>
        <Button color="inherit" component={Link} to="/favorites">Favoritos</Button>
        <Button color="inherit" component={Link} to="/my-recipes">Mis Recetas</Button>
        <Button color="inherit" component={Link} to="/create-recipe">Crear Receta</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
