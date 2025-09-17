import React, { useState } from 'react';
import api from '../services/api';
import { uploadProfileImage } from '../services/azureImageUpload';
import { TextField, Button, Box, Typography, Paper, Input, Alert } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }
    try {
      setLoading(true);
      console.log('Iniciando proceso de registro...');
      let profile_img_url = '';
      if (profileImage) {
        try {
          console.log('Subiendo imagen de perfil:', profileImage.name);
          profile_img_url = await uploadProfileImage(profileImage);
          console.log('URL de imagen:', profile_img_url);
        } catch (imgError) {
          console.warn('Error al subir imagen, continuando sin imagen:', imgError);
          // Continuamos sin imagen en caso de error
          profile_img_url = '';
        }
      }
      const body = {
        username,
        email,
        password,
        profile_img: profile_img_url || 'default-profile.jpg' // Usar un valor por defecto si no hay imagen
      };
      console.log('Enviando datos de registro:', { ...body, password: '***' });
      const res = await api.post('/auth/register', body);
      console.log('Respuesta del registro:', res.data);
      if (res.data.ok) {
        setSuccess('Usuario registrado correctamente. Redirigiendo al login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      console.error('Error completo en registro:', err);
      console.error('Error response:', err.response);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Error al registrar usuario');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ background: 'linear-gradient(120deg, #ffe0b2 0%, #ffcc80 100%)' }}>
      <Paper elevation={6} sx={{ padding: 5, maxWidth: 420, borderRadius: 6, boxShadow: 8, mt: 10 }}>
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
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 700, color: '#ff5722', letterSpacing: 2 }}>
          Registro de Usuario
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Nombre de usuario"
            variant="filled"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            sx={{ borderRadius: 2, background: '#fffde7', boxShadow: 1 }}
          />
          <TextField
            label="Correo electrónico"
            type="email"
            variant="filled"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{ borderRadius: 2, background: '#fffde7', boxShadow: 1 }}
          />
          <TextField
            label="Contraseña"
            type="password"
            variant="filled"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{ borderRadius: 2, background: '#fffde7', boxShadow: 1 }}
          />
          <TextField
            label="Confirmar contraseña"
            type="password"
            variant="filled"
            fullWidth
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            sx={{ borderRadius: 2, background: '#fffde7', boxShadow: 1 }}
          />
          <Box mt={2} mb={2}>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Sube tu foto de perfil (opcional - puede fallar por configuración de Azure)
            </Typography>
            <Input
              type="file"
              inputProps={{ accept: 'image/*' }}
              onChange={(e) => setProfileImage(e.target.files[0])}
              sx={{ background: '#fffde7', borderRadius: 2, boxShadow: 1, p: 1 }}
            />
          </Box>
          <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading} sx={{ mt: 3, fontWeight: 600, borderRadius: 2, fontSize: '1.1rem', boxShadow: 2 }}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </Button>
          <Button component={Link} to="/" variant="text" color="primary" fullWidth sx={{ mt: 2, fontWeight: 500, borderRadius: 2 }}>
            Regresar
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Register;
