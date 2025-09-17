import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Card, 
  CardContent, 
  CardMedia, 
  Grid, 
  CircularProgress, 
  Button,
  IconButton
} from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import api from '../services/api';

const Favorites = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAuthenticated = Boolean(localStorage.getItem('user'));

  useEffect(() => {
    if (isAuthenticated) {
      loadFavoriteRecipes();
    }
  }, [isAuthenticated]);

  const loadFavoriteRecipes = async () => {
    try {
      setLoading(true);
      
      // Obtener IDs de favoritos desde localStorage
      const favoriteIds = JSON.parse(localStorage.getItem(`favorites_${user?.username}`) || '[]');
      
      if (favoriteIds.length === 0) {
        setFavoriteRecipes([]);
        return;
      }
      
      // Obtener todas las recetas
      const response = await api.get('/recipes');
      const allRecipes = response.data || [];
      
      // Filtrar solo las recetas que están en favoritos
      const favorites = allRecipes.filter(recipe => favoriteIds.includes(recipe.id));
      setFavoriteRecipes(favorites);
      
      console.log(`Cargadas ${favorites.length} recetas favoritas`);
      
    } catch (error) {
      console.error('Error al cargar recetas favoritas:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = (recipeId) => {
    // Remover de localStorage
    const favoriteIds = JSON.parse(localStorage.getItem(`favorites_${user?.username}`) || '[]');
    const updatedIds = favoriteIds.filter(id => id !== recipeId);
    localStorage.setItem(`favorites_${user?.username}`, JSON.stringify(updatedIds));
    
    // Actualizar estado local
    setFavoriteRecipes(prev => prev.filter(recipe => recipe.id !== recipeId));
    
    console.log(`Receta ${recipeId} removida de favoritos`);
  };

  if (!isAuthenticated) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh" sx={{ mt: 8 }}>
        <Paper elevation={3} sx={{ padding: 4, maxWidth: 400 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Acceso Requerido
          </Typography>
          <Typography variant="body1" align="center" gutterBottom>
            Debes iniciar sesión para ver tus recetas favoritas.
          </Typography>
          <Box display="flex" justifyContent="center" mt={3}>
            <Button variant="contained" component={Link} to="/login">
              Iniciar Sesión
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 3, marginTop: 8 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Mis Recetas Favoritas
      </Typography>
      <Typography variant="subtitle1" align="center" gutterBottom color="text.secondary">
        {favoriteRecipes.length} receta{favoriteRecipes.length !== 1 ? 's' : ''} guardada{favoriteRecipes.length !== 1 ? 's' : ''}
      </Typography>
      
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : favoriteRecipes.length === 0 ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <Paper elevation={3} sx={{ padding: 4, maxWidth: 500, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              No tienes recetas favoritas aún
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Explora recetas y guárdalas como favoritas usando el botón ♥
            </Typography>
            <Button variant="contained" component={Link} to="/" sx={{ mt: 2 }}>
              Explorar Recetas
            </Button>
          </Paper>
        </Box>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {favoriteRecipes.map((recipe) => (
            <Grid item xs={12} sm={6} md={4} key={recipe.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {recipe.picture && (
                  <CardMedia
                    component="img"
                    height="200"
                    image={recipe.picture}
                    alt={recipe.title}
                  />
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    {recipe.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Por: {recipe.username}
                  </Typography>
                  <Typography variant="body2">
                    {recipe.description}
                  </Typography>
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Button size="small" variant="outlined" component={Link} to={`/recipe/${recipe.id}`}>
                      Ver Receta
                    </Button>
                    <IconButton 
                      onClick={() => removeFavorite(recipe.id)}
                      color="error"
                      title="Remover de favoritos"
                    >
                      <FavoriteIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Favorites;
