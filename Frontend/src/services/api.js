import axios from 'axios';

// Usar la IP pública de la VM1 para el backend
const API_BASE_URL = 'http://135.119.173.42:3000/api';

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
