import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, Input, Alert } from '@mui/material';
import api from '../services/api';
import { uploadProfileImage } from '../services/azureImageUpload';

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
      let profileImgUrl = '';
      if (profileImage) {
        profileImgUrl = await uploadProfileImage(profileImage);
      }
      const res = await api.post('/auth/register', {
        username,
        email,
        password,
        profile_img: profileImgUrl,
      });
      if (res.data.ok) {
        setSuccess('¡Registro exitoso!');
      } else {
        setError(res.data.message || 'Error al registrar');
      }
    } catch (err) {
      setError('Error al registrar');
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
      <Paper elevation={3} sx={{ padding: 4, maxWidth: 400 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Registro de Usuario
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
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
        </form>
      </Paper>
    </Box>
  );
};

export default Register;
