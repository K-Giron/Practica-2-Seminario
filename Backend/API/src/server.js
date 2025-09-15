import http from 'http';

import { loadEnv } from './config/env.js';

loadEnv();

const { default: app } = await import("./app.js");
const port = process.env.PORT || 3000;
http.createServer(app).listen(
    port, () => console.log(`Servicio corriendo en el puerto: ${port}`));