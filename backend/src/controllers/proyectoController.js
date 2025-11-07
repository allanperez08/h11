import Proyecto from '../models/Proyecto.js';

// Insertar un nuevo proyecto
const crearProyecto = async (req, res) => {
  try {
    const nuevoProyecto = new Proyecto(req.body);
    await nuevoProyecto.save();
    res.status(201).json({ message: 'Proyecto creado', data: nuevoProyecto });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const mensaje = Object.values(error.errors).map(val => val.message)[0];
      return res.status(400).json({ message: mensaje });
    }
    res.status(500).json({ message: 'Error al crear el proyecto', error: error.message });
  }
};

// Mostrar / Buscar todos los proyectos
const obtenerProyectos = async (req, res) => {
  try {
    const { nombre } = req.query; 
    const query = {};
    if (nombre) {
      query.nombre = new RegExp(nombre, 'i');
    }

    const proyectos = await Proyecto.find(query)
      .populate('encargado_id', 'nombre dpi');
      
    res.status(200).json(proyectos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los proyectos', error: error.message });
  }
};

// Actualizar datos principales de un proyecto
const actualizarProyecto = async (req, res) => {
  try {
    const proyecto = await Proyecto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!proyecto) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }
    res.status(200).json({ message: 'Proyecto actualizado', data: proyecto });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el proyecto', error: error.message });
  }
};

// --- LÓGICA DE DATOS INCRUSTADOS (FAMILIAS BENEFICIADAS) ---

// Insertar una nueva familia en un proyecto
const agregarFamilia = async (req, res) => {
  try {
    const proyecto = await Proyecto.findById(req.params.id);
    if (!proyecto) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }
    
    const proyectoActualizado = await Proyecto.findByIdAndUpdate(
      req.params.id,
      { $push: { familiasBeneficiadas: req.body } },
      { new: true, runValidators: true }
    );

    res.status(201).json({ message: 'Familia agregada', data: proyectoActualizado });
  } catch (error) {
    res.status(500).json({ message: 'Error al agregar la familia', error: error.message });
  }
};

// Actualizar una familia específica dentro de un proyecto
const actualizarFamilia = async (req, res) => {
  try {
    const proyectoActualizado = await Proyecto.findOneAndUpdate(
      { 
        _id: req.params.id, 
        'familiasBeneficiadas._id': req.params.familiaId 
      },
      { 
        $set: { 'familiasBeneficiadas.$': req.body } 
      },
      { new: true, runValidators: true }
    );

    if (!proyectoActualizado) {
      return res.status(404).json({ message: 'Proyecto o familia no encontrada' });
    }
    res.status(200).json({ message: 'Familia actualizada', data: proyectoActualizado });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la familia', error: error.message });
  }
};

// Eliminar una familia de un proyecto
const eliminarFamilia = async (req, res) => {
  try {
    const { id, familiaId } = req.params;

    const proyectoActualizado = await Proyecto.findByIdAndUpdate(
      id,
      { $pull: { familiasBeneficiadas: { _id: familiaId } } },
      { new: true } // NOS DEVUELVE EL DOCUMENTO ACTUALIZADO
    );

    if (!proyectoActualizado) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }

    res.status(200).json({ message: 'Familia eliminada', data: proyectoActualizado });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la familia', error: error.message });
  }
};

export {
  crearProyecto,
  obtenerProyectos,
  actualizarProyecto,
  agregarFamilia,
  actualizarFamilia,
  eliminarFamilia
};