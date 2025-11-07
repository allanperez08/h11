import express from 'express';
const router = express.Router();
import {
  crearProyecto,
  obtenerProyectos,
  actualizarProyecto,
  agregarFamilia,
  actualizarFamilia,
  eliminarFamilia
} from '../controllers/proyectoController.js';

// Rutas para el Proyecto
router.route('/')
  .post(crearProyecto)  
  .get(obtenerProyectos);

router.route('/:id')
  .put(actualizarProyecto);

// --- Rutas para las Familias INCRUSTADAS ---
router.route('/:id/familias')
  .post(agregarFamilia);

// Actualizar una familia específica dentro de un proyecto
router.route('/:id/familias/:familiaId')
  .put(actualizarFamilia)
  .delete(eliminarFamilia);

export default router;