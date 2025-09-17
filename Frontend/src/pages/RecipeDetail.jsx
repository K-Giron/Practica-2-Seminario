import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Paper, 
  CircularProgress, 
  Button,
  IconButton,
  Chip,
  Divider,
  Avatar,
  Stack
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import api from '../services/api';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAuthenticated = Boolean(localStorage.getItem('user'));

  useEffect(() => {
    loadRecipeDetail();
    if (isAuthenticated) {
      checkIfFavorite();
    }
  }, [id, isAuthenticated]);

  const loadRecipeDetail = async () => {
    try {
      setLoading(true);
      
      // Obtener todas las recetas y buscar la específica
      const response = await api.get('/recipes');
      const allRecipes = response.data || [];
      const foundRecipe = allRecipes.find(r => r.id === parseInt(id));
      
      if (foundRecipe) {
        setRecipe(foundRecipe);
      } else {
        console.error('Receta no encontrada');
        // TODO: Mostrar página de error 404
      }
      
    } catch (error) {
      console.error('Error al cargar detalle de receta:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkIfFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem(`favorites_${user?.username}`) || '[]');
    setIsFavorite(favorites.includes(parseInt(id)));
  };

  const toggleFavorite = () => {
    if (!isAuthenticated) {
      alert('Debes iniciar sesión para guardar favoritos');
      return;
    }

    const favorites = JSON.parse(localStorage.getItem(`favorites_${user?.username}`) || '[]');
    const recipeId = parseInt(id);
    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = favorites.filter(fId => fId !== recipeId);
    } else {
      updatedFavorites = [...favorites, recipeId];
    }

    localStorage.setItem(`favorites_${user?.username}`, JSON.stringify(updatedFavorites));
    setIsFavorite(!isFavorite);
    
    console.log(`${isFavorite ? 'Removido' : 'Agregado'} favorito para receta ${id}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh" sx={{ mt: 8 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (!recipe) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh" sx={{ mt: 8 }}>
        <Paper elevation={3} sx={{ padding: 4, maxWidth: 400, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            Receta no encontrada
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            La receta que buscas no existe o ha sido eliminada.
          </Typography>
          <Button variant="contained" onClick={() => navigate('/')} sx={{ mt: 2 }}>
            Volver al Inicio
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, margin: '0 auto', padding: 3, marginTop: 8 }}>
      {/* Header con navegación */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          variant="outlined"
        >
          Volver
        </Button>
        
        {isAuthenticated && (
          <IconButton 
            onClick={toggleFavorite}
            color={isFavorite ? 'error' : 'default'}
            size="large"
            title={isFavorite ? 'Remover de favoritos' : 'Agregar a favoritos'}
          >
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        )}
      </Box>

      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        {/* Imagen de la receta */}
        {recipe.picture && (
          <Box
            component="img"
            src={recipe.picture}
            alt={recipe.title}
            sx={{
              width: '100%',
              height: 300,
              objectFit: 'cover'
            }}
          />
        )}

        <Box sx={{ padding: 4 }}>
          {/* Título de la receta */}
          <Typography variant="h3" component="h1" gutterBottom>
            {recipe.title}
          </Typography>

          {/* Información del autor y fecha */}
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Chip 
              icon={<Avatar sx={{ width: 20, height: 20 }}><PersonIcon fontSize="small" /></Avatar>}
              label={`Por ${recipe.username}`}
              variant="outlined"
            />
            <Chip 
              icon={<CalendarTodayIcon />}
              label={formatDate(recipe.creation_date)}
              variant="outlined"
            />
          </Stack>

          <Divider sx={{ my: 3 }} />

          {/* Descripción de la receta */}
          <Typography variant="h5" gutterBottom>
            Descripción
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              lineHeight: 1.8,
              whiteSpace: 'pre-line',  // Respeta saltos de línea
              fontSize: '1.1rem'
            }}
          >
            {recipe.description}
          </Typography>

          <Divider sx={{ my: 3 }} />

          {/* Acciones */}
          <Box display="flex" gap={2} justifyContent="center">
            <Button variant="outlined" onClick={() => navigate('/')}>
              Ver Más Recetas
            </Button>
            {isAuthenticated && (
              <Button 
                variant="contained" 
                startIcon={isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                onClick={toggleFavorite}
                color={isFavorite ? 'error' : 'primary'}
              >
                {isFavorite ? 'En Favoritos' : 'Agregar a Favoritos'}
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default RecipeDetail;
