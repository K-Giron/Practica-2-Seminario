import express from 'express';
import cors from 'cors';
import { checkConnection } from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import recipesRoutes from './routes/recipes.routes.js';
import favoritesRoutes from './routes/favorites.routes.js';


const app = express();
app.use(cors({
origin: process.env.CORS_ALLOWED_ORIGINS || '*',
methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
allowedHeaders: ['Content-Type', 'Authorization','X-User-Id'],
}));
app.use(express.json());


//ruta para verificacion
app.get('/health', 
    (req, res) => res.status(200).json({ status: 'OK' }));

checkConnection()
    .then(() => console.log('Database connected'))
    .catch(err => {
        console.error('Database connection failed:', err);
        process.exit(1);
    });

//rutas de la pagina de recetas
app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipesRoutes);
app.use('/api/favorites', favoritesRoutes);

export default app;