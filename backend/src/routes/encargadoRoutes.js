import express from 'express';
const router = express.Router();
import {
  crearEncargado,
  obtenerEncargados,
  actualizarEncargado,
  eliminarEncargado
} from '../controllers/encargadoController.js';

// Ruta para /api/encargados
router.route('/')
  .post(crearEncargado)   
  .get(obtenerEncargados); 

// Ruta para /api/encargados/:id
router.route('/:id')
  .put(actualizarEncargado) 
  .delete(eliminarEncargado);

export default router;