import axios from 'axios';

// Reemplaza esta URL por la de tu Azure Function para subir imágenes
const AZURE_FUNCTION_URL = 'https://apimanagementg21.azure-api.net/func-recetas-g21/uploadProfileImage';

export async function uploadProfileImage(file) {
  // Convertir el archivo a base64
  const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = error => reject(error);
  });

  const base64 = await toBase64(file);
  const body = {
    nombre: file.name,
    imagen: base64
  };
  const headers = {
    'Content-Type': 'application/json'
  };
  try {
    const res = await axios.post(AZURE_FUNCTION_URL, body, { headers });
    // La función devuelve la URL pública en fileUrl
    return res.data.fileUrl;
  } catch (err) {
    throw new Error('Error al subir la imagen a Azure');
  }
}
