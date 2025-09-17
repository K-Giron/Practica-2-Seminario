
import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, Alert } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    console.log('Intentando login con:', { username, password });
    console.log('API Base URL:', api.defaults.baseURL);
    
    try {
      const res = await api.post('/auth/login', { username, password });
      console.log('Respuesta del servidor:', res.data);
      // Si el backend devuelve ok:true, el login es exitoso
      if (res.data.ok) {
        setSuccess('¡Inicio de sesión exitoso!');
        // Puedes guardar el usuario en localStorage si lo deseas
        localStorage.setItem('user', JSON.stringify(res.data.user));
        // Redireccionar a la página principal
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        setError('Credenciales incorrectas');
      }
    } catch (error) {
      console.error('Error completo:', error);
      console.error('Error response:', error.response);
      console.error('Error message:', error.message);
      if (error.code === 'ERR_NETWORK') {
        setError('Error de conexión. Verifique que el servidor esté ejecutándose en http://localhost:3000');
      } else if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('Error al iniciar sesión. Verifique su conexión');
      }
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ background: 'linear-gradient(120deg, #ffe0b2 0%, #ffcc80 100%)' }}>
      <Paper elevation={6} sx={{ padding: 5, maxWidth: 400, borderRadius: 6, boxShadow: 8 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 700, color: '#ff5722', letterSpacing: 2 }}>
          Iniciar Sesión
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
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
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3, fontWeight: 600, borderRadius: 2, fontSize: '1.1rem', boxShadow: 2 }}>
            Ingresar
          </Button>
          <Button component={Link} to="/" variant="text" color="primary" fullWidth sx={{ mt: 2, fontWeight: 500, borderRadius: 2 }}>
            Regresar
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Login;
