import axios from 'axios';

// Reemplaza esta URL por la de tu Azure Function para subir imágenes
const AZURE_FUNCTION_URL = 'https://apimanagementg21.azure-api.net/func-recetas-g21/uploadProfileImage';

export async function uploadProfileImage(file, username) {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('username', username);
  try {
    const res = await axios.post(AZURE_FUNCTION_URL, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    // Se espera que la función devuelva la URL pública de la imagen
    return res.data.url;
  } catch (err) {
    throw new Error('Error al subir la imagen a Azure');
  }
}
