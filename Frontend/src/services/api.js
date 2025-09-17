import axios from 'axios';

// Usando proxy de Vite - las peticiones a /api se redirigirán a localhost:3000
const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 segundos timeout
  headers: {
    'Content-Type': 'application/json',
  }
});

// Interceptor para debug
api.interceptors.request.use(request => {
  console.log('Enviando petición a:', request.url);
  console.log('URL completa:', `${request.baseURL}${request.url}`);
  return request;
});

api.interceptors.response.use(
  response => {
    console.log('Respuesta recibida:', response);
    return response;
  },
  error => {
    console.error('Error en la petición:', error);
    return Promise.reject(error);
  }
);

export default api;
