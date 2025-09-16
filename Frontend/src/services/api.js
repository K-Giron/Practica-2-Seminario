import axios from 'axios';

// Cambia la URL base por la IP de tu VM y el puerto correcto
const API_BASE_URL = 'http://135.119.173.42:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
