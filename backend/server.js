import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './src/config/database.js';

// Rutas
import encargadoRoutes from './src/routes/encargadoRoutes.js';
import proyectoRoutes from './src/routes/proyectoRoutes.js';

// Iniciar conexión a la BD
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Para que el servidor entienda JSON

app.get('/', (req, res) => {
  res.send('API del Proyecto Benéfico funcionando...');
});

// Rutas
app.use('/api/encargados', encargadoRoutes);
app.use('/api/proyectos', proyectoRoutes);

// Puerto
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});