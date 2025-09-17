import React, { useState } from 'react';
// import api from '../services/api'; // Comentado temporalmente para modo demo
import { uploadProfileImage } from '../services/azureImageUpload';
import { 
  TextField, 
  Button, 
  Box, 
  Typography, 
  Paper, 
  Input, 
  Alert,
  Container
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CreateRecipe = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [recipeImage, setRecipeImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!title.trim() || !description.trim()) {
      setError('El título y la descripción son obligatorios');
      return;
    }

    // Obtener información del usuario logueado
    const userInfo = JSON.parse(localStorage.getItem('user') || '{}');
    if (!userInfo.username) {
      setError('Debes estar logueado para crear una receta');
      return;
    }

    try {
      setLoading(true);
      console.log('Iniciando proceso de creación de receta...');
      
      let picture_url = 'default-recipe.jpg'; // Imagen por defecto
      
      if (recipeImage) {
        try {
          console.log('Subiendo imagen de receta:', recipeImage.name);
          picture_url = await uploadProfileImage(recipeImage);
          console.log('URL de imagen:', picture_url);
        } catch (imgError) {
          console.warn('Error al subir imagen, usando imagen por defecto:', imgError);
          // Continuamos con imagen por defecto en caso de error
          picture_url = 'default-recipe.jpg';
        }
      }

      const body = {
        username: userInfo.username,
        title: title.trim(),
        description: description.trim(),
        picture: picture_url
      };
      
      console.log('Enviando datos de receta:', body);
      
      // Usar el endpoint de Azure Function saveRecipe
      const azureEndpoint = 'https://apimanagementg21.azure-api.net/func-recetas-g21/saveRecipe';
      
      const azureRes = await fetch(azureEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
      });
      
      const azureData = await azureRes.json();
      console.log('Respuesta de Azure:', azureData);
      
      if (azureRes.ok) {
        setSuccess('✅ Receta creada correctamente en Azure. Redirigiendo...');
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        throw new Error(azureData.message || `Error ${azureRes.status}: ${azureRes.statusText}`);
      }
    } catch (err) {
      console.error('Error completo al crear receta:', err);
      console.error('Error response:', err.response);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Error al crear la receta');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, minHeight: '100vh', background: 'linear-gradient(120deg, #fff3e0 0%, #ffe0b2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper elevation={6} sx={{ padding: 5, maxWidth: 500, borderRadius: 6, boxShadow: 8 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 700, color: '#ff5722', letterSpacing: 2 }}>
          Crear Nueva Receta
        </Typography>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}
        <form onSubmit={handleSubmit}>
          <TextField
            label="Título de la receta"
            variant="filled"
            fullWidth
            margin="normal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Ej: Spaghetti Bolognese"
            sx={{ borderRadius: 2, background: '#fffde7', boxShadow: 1 }}
          />
          <TextField
            label="Descripción"
            variant="filled"
            fullWidth
            margin="normal"
            multiline
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder="Describe tu receta, ingredientes, pasos de preparación..."
            sx={{ borderRadius: 2, background: '#fffde7', boxShadow: 1 }}
          />
          <Box mt={2} mb={2}>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Imagen de la receta (opcional - se usará imagen por defecto si falla)
            </Typography>
            <Input
              type="file"
              inputProps={{ accept: 'image/*' }}
              onChange={(e) => setRecipeImage(e.target.files[0])}
              fullWidth
              sx={{ background: '#fffde7', borderRadius: 2, boxShadow: 1, p: 1 }}
            />
          </Box>
          <Box display="flex" gap={2} mt={3}>
            <Button 
              type="submit" 
              variant="contained" 
              color="primary" 
              fullWidth 
              disabled={loading}
              size="large"
              sx={{ fontWeight: 600, borderRadius: 2, fontSize: '1.1rem', boxShadow: 2 }}
            >
              {loading ? 'Creando receta...' : 'Crear Receta'}
            </Button>
            <Button 
              variant="outlined" 
              color="secondary" 
              fullWidth
              onClick={() => navigate('/')}
              disabled={loading}
              size="large"
              sx={{ fontWeight: 500, borderRadius: 2 }}
            >
              Cancelar
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default CreateRecipe;
