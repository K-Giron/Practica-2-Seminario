import React, { useState, useEffect } from 'react';
import { Button, Box, Typography, Paper, Card, CardContent, CardMedia, Grid, CircularProgress, IconButton, Snackbar, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import api from '../services/api';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' });
  const isAuthenticated = Boolean(localStorage.getItem('user'));
  const user = isAuthenticated ? JSON.parse(localStorage.getItem('user')) : null;

  useEffect(() => {
    if (isAuthenticated) {
      loadRecipes();
      loadFavorites();
    }
  }, [isAuthenticated]); // loadFavorites es estable, no necesita dependencia

  const loadRecipes = async () => {
    try {
      setLoading(true);
      const response = await api.get('/recipes');
      setRecipes(response.data || []);
    } catch (error) {
      console.error('Error al cargar recetas:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = () => {
    // Cargar favoritos desde localStorage (simulando backend)
    const storedFavorites = JSON.parse(localStorage.getItem(`favorites_${user?.username}`) || '[]');
    setFavorites(storedFavorites);
  };

  const toggleFavorite = async (recipeId) => {
    if (!isAuthenticated) {
      setSnackbar({ open: true, message: 'Debes iniciar sesión para guardar favoritos', type: 'warning' });
      return;
    }

    try {
      const isFavorite = favorites.includes(recipeId);
      let updatedFavorites;
      
      if (isFavorite) {
        // Remover de favoritos
        updatedFavorites = favorites.filter(id => id !== recipeId);
        setSnackbar({ open: true, message: 'Receta removida de favoritos', type: 'info' });
      } else {
        // Agregar a favoritos
        updatedFavorites = [...favorites, recipeId];
        setSnackbar({ open: true, message: 'Receta agregada a favoritos', type: 'success' });
      }
      
      setFavorites(updatedFavorites);
      // Guardar en localStorage (simulando backend)
      localStorage.setItem(`favorites_${user?.username}`, JSON.stringify(updatedFavorites));
      
      console.log(`${isFavorite ? 'Removido' : 'Agregado'} favorito para receta ID: ${recipeId}`);
      
      // TODO: Aquí se haría la petición al backend cuando esté disponible
      // await api.post('/favorites', { recipeId, action: isFavorite ? 'remove' : 'add' });
      
    } catch (error) {
      console.error('Error al gestionar favorito:', error);
      setSnackbar({ open: true, message: 'Error al gestionar favorito', type: 'error' });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (isAuthenticated) {
    return (
      <Box sx={{
        padding: { xs: 1, md: 4 },
        marginTop: 10,
        minHeight: '100vh',
        background: 'linear-gradient(120deg, #fff3e0 0%, #ffe0b2 100%)',
      }}>
        <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 700, color: '#ff5722', letterSpacing: 2 }}>
          ¡Bienvenido, {user?.username}!
        </Typography>
        <Typography variant="h5" align="center" gutterBottom sx={{ color: '#ff9800', fontWeight: 500 }}>
          Explora todas las recetas
        </Typography>
        
        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {recipes.length === 0 ? (
              <Grid item xs={12}>
                <Paper sx={{ padding: 3, textAlign: 'center' }}>
                  <Typography variant="h6">
                    No hay recetas disponibles. ¡Sé el primero en crear una!
                  </Typography>
                  <Button variant="contained" component={Link} to="/create-recipe" sx={{ mt: 2 }}>
                    Crear Primera Receta
                  </Button>
                </Paper>
              </Grid>
            ) : (
              recipes.map((recipe) => (
                <Grid item xs={12} sm={6} md={4} key={recipe.id}>
                  <Card sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: 6,
                    borderRadius: 4,
                    transition: 'transform 0.2s',
                    '&:hover': { transform: 'scale(1.03)', boxShadow: 12 },
                    background: 'linear-gradient(120deg, #fffde7 0%, #ffe0b2 100%)',
                  }}>
                    {recipe.picture && (
                      <CardMedia
                        component="img"
                        height="200"
                        image={recipe.picture}
                        alt={recipe.title}
                        sx={{ objectFit: 'cover', borderRadius: 4, boxShadow: 2 }}
                      />
                    )}
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, color: '#ff9800' }}>
                        {recipe.title}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                          Por: {recipe.username}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: '#333', mb: 2 }}>
                        {recipe.description}
                      </Typography>
                      <Box sx={{ mt: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Button size="small" variant="contained" color="primary" component={Link} to={`/recipe/${recipe.id}`} sx={{ fontWeight: 600, borderRadius: 2 }}>
                          Ver Receta
                        </Button>
                        <IconButton 
                          onClick={() => toggleFavorite(recipe.id)}
                          color={favorites.includes(recipe.id) ? 'error' : 'default'}
                          title={favorites.includes(recipe.id) ? 'Remover de favoritos' : 'Agregar a favoritos'}
                          sx={{ transition: 'color 0.2s', fontSize: 28 }}
                        >
                          {favorites.includes(recipe.id) ? <FavoriteIcon fontSize="large" /> : <FavoriteBorderIcon fontSize="large" />}
                        </IconButton>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            )}
          </Grid>
        )}
        
        <Snackbar 
          open={snackbar.open} 
          autoHideDuration={3000} 
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbar.type} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    );
  }
  // Vista para usuarios no autenticados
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
