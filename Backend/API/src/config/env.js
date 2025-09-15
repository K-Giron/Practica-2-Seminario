// api/src/config/env.js
import dotenv from "dotenv";
export function loadEnv() {
  dotenv.config(); 
  const required = ["DB_HOST","DB_PORT","DB_NAME","DB_USER","DB_PASSWORD"];
  for (const k of required) {
    if (!process.env[k]) console.warn(`[WARN] Falta variable de entorno: ${k}`);
  }
}
