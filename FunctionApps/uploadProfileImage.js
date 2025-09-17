const { BlobServiceClient } = require("@azure/storage-blob");
const { Buffer } = require("buffer");

module.exports = async function (context, req) {
  try {
    const { nombre, imagen } = req.body || {};

    if (!nombre || !imagen) {
      context.res = {
        status: 400,
        body: { ok: false, message: "Faltan datos requeridos (nombre, imagen)." }
      };
      return;
    }

    // Conexión a tu Storage Account
    const conn = process.env.CUSTOM_STORAGE_CONN;
    const containerName = process.env.BLOB_CONTAINER || "profile-images";

    const blobService = BlobServiceClient.fromConnectionString(conn);
    const containerClient = blobService.getContainerClient(containerName);

    // Crear contenedor si no existe
    await containerClient.createIfNotExists();

    // Cliente para el archivo
    const blockBlobClient = containerClient.getBlockBlobClient(nombre);
    const buffer = Buffer.from(imagen, "base64");

    // Detectar content-type por extensión
    const contentType =
      nombre.toLowerCase().endsWith(".png") ? "image/png" :
      (nombre.toLowerCase().endsWith(".jpg") || nombre.toLowerCase().endsWith(".jpeg")) ? "image/jpeg" :
      "application/octet-stream";

    // Subir a Blob Storage
    await blockBlobClient.upload(buffer, buffer.length, {
      blobHTTPHeaders: { blobContentType: contentType }
    });

    // URL pública (válida si el contenedor es público)
    const fileUrl = blockBlobClient.url;

    context.res = {
      status: 200,
      body: {
        ok: true,
        message: "Archivo guardado con éxito",
        fileUrl
      }
    };
  } catch (error) {
    context.log.error(error.message);
    context.res = {
      status: 500,
      body: { ok: false, error: error.message }
    };
  }
};
