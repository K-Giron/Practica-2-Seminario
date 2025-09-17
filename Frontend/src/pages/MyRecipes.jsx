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
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert
} from '@mui/material';
import { Link } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../services/api';

const MyRecipes = () => {
  const [myRecipes, setMyRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, recipeId: null, recipeTitle: '' });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' });
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAuthenticated = Boolean(localStorage.getItem('user'));

  useEffect(() => {
    if (isAuthenticated) {
      loadMyRecipes();
    }
  }, [isAuthenticated]);

  const loadMyRecipes = async () => {
    try {
      setLoading(true);
      
      // Obtener todas las recetas del backend
      const response = await api.get('/recipes');
      const allRecipes = response.data || [];
      
      // Filtrar solo las recetas del usuario actual
      const userRecipes = allRecipes.filter(recipe => recipe.username === user?.username);
      setMyRecipes(userRecipes);
      
      console.log(`Cargadas ${userRecipes.length} recetas del usuario ${user?.username}`);
      
    } catch (error) {
      console.error('Error al cargar mis recetas:', error);
      setSnackbar({ open: true, message: 'Error al cargar las recetas', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (recipeId, recipeTitle) => {
    setDeleteDialog({ open: true, recipeId, recipeTitle });
  };

  const handleDeleteConfirm = async () => {
    try {
      // TODO: Cuando el backend esté disponible, hacer la petición DELETE
      // await api.delete(`/recipes/${deleteDialog.recipeId}`);
      
      // Por ahora, solo simular la eliminación localmente
      setMyRecipes(prev => prev.filter(recipe => recipe.id !== deleteDialog.recipeId));
      setSnackbar({ open: true, message: 'Receta eliminada correctamente (DEMO)', type: 'success' });
      
      console.log(`Receta eliminada (DEMO): ${deleteDialog.recipeTitle}`);
      
    } catch (error) {
      console.error('Error al eliminar receta:', error);
      setSnackbar({ open: true, message: 'Error al eliminar la receta', type: 'error' });
    } finally {
      setDeleteDialog({ open: false, recipeId: null, recipeTitle: '' });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, recipeId: null, recipeTitle: '' });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (!isAuthenticated) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh" sx={{ mt: 8 }}>
        <Paper elevation={3} sx={{ padding: 4, maxWidth: 400 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Acceso Requerido
          </Typography>
          <Typography variant="body1" align="center" gutterBottom>
            Debes iniciar sesión para ver tus recetas.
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
        Mis Recetas
      </Typography>
      <Typography variant="subtitle1" align="center" gutterBottom color="text.secondary">
        {myRecipes.length} receta{myRecipes.length !== 1 ? 's' : ''} creada{myRecipes.length !== 1 ? 's' : ''} por {user?.username}
      </Typography>
      
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : myRecipes.length === 0 ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <Paper elevation={3} sx={{ padding: 4, maxWidth: 500, textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              No has creado recetas aún
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              ¡Comparte tus recetas favoritas con la comunidad!
            </Typography>
            <Button variant="contained" component={Link} to="/create-recipe" sx={{ mt: 2 }}>
              Crear Mi Primera Receta
            </Button>
          </Paper>
        </Box>
      ) : (
        <>
          <Box display="flex" justifyContent="center" mb={3}>
            <Button variant="contained" component={Link} to="/create-recipe" size="large">
              + Crear Nueva Receta
            </Button>
          </Box>
          
          <Grid container spacing={3}>
            {myRecipes.map((recipe) => (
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
                      Creada el: {new Date(recipe.creation_date).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2">
                      {recipe.description}
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Button 
                        size="small" 
                        variant="outlined" 
                        component={Link} 
                        to={`/recipe/${recipe.id}`}
                      >
                        Ver Detalle
                      </Button>
                      <IconButton 
                        size="small"
                        color="primary"
                        title="Editar receta"
                        onClick={() => console.log('Editar receta:', recipe.id)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton 
                        size="small"
                        color="error"
                        title="Eliminar receta"
                        onClick={() => handleDeleteClick(recipe.id, recipe.title)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}

      {/* Dialog de confirmación para eliminar */}
      <Dialog open={deleteDialog.open} onClose={handleDeleteCancel}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar la receta "<strong>{deleteDialog.recipeTitle}</strong>"?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} color="primary">
            Cancelar
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar para notificaciones */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={4000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.type} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default MyRecipes;
