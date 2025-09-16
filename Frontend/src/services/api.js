import axios from 'axios';

// Cambia la URL base por la de tu backend local
const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
