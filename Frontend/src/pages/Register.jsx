import React, { useState } from 'react';
import api from '../services/api';
import { uploadProfileImage } from '../services/azureImageUpload';
import { TextField, Button, Box, Typography, Paper, Input } from '@mui/material';
import { Link } from 'react-router-dom';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileImage, setProfileImage] = useState(null);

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
      let profile_img_url = '';
      if (profileImage) {
        profile_img_url = await uploadProfileImage(profileImage);
      }
      const body = {
        username,
        email,
        password,
        profile_img: profile_img_url
      };
      const res = await api.post('/auth/register', body);
      setSuccess('Usuario registrado correctamente');
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setProfileImage(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar usuario');
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
      <Paper elevation={3} sx={{ padding: 4, maxWidth: 400, mt: 10 }}>
        {error && (
          <Box mb={2} bgcolor="#ffebee" color="#c62828" p={2} borderRadius={2}>
            <Typography variant="body1">{error}</Typography>
          </Box>
        )}
        {success && (
          <Box mb={2} bgcolor="#e8f5e9" color="#2e7d32" p={2} borderRadius={2}>
            <Typography variant="body1">{success}</Typography>
          </Box>
        )}
        <Typography variant="h5" align="center" gutterBottom>
          Registro de Usuario
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Nombre de usuario"
            variant="outlined"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <TextField
            label="Correo electrónico"
            type="email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label="Contraseña"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <TextField
            label="Confirmar contraseña"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <Box mt={2} mb={2}>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Sube tu foto de perfil (imagen pública)
            </Typography>
            <Input
              type="file"
              inputProps={{ accept: 'image/*' }}
              onChange={(e) => setProfileImage(e.target.files[0])}
            />
          </Box>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Registrarse
          </Button>
          <Button component={Link} to="/" variant="text" color="primary" fullWidth sx={{ mt: 1 }}>
            Regresar
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Register;
