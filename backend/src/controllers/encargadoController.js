import Encargado from '../models/Encargado.js';
import Proyecto from '../models/Proyecto.js';

// Insertar un nuevo encargado
const crearEncargado = async (req, res) => {
  try {
    const nuevoEncargado = new Encargado(req.body);
    await nuevoEncargado.save();
    res.status(201).json({ message: 'Encargado creado', data: nuevoEncargado });
  } catch (error) {
    // Manejar errores de validación
    if (error.code === 11000) {
      return res.status(400).json({ message: 'El DPI ingresado ya existe' });
    }
    if (error.name === 'ValidationError') {
      const mensaje = Object.values(error.errors).map(val => val.message)[0];
      return res.status(400).json({ message: mensaje });
    }
    res.status(500).json({ message: 'Error al crear el encargado', error: error.message });
  }
};

// Mostrar / Buscar todos los encargados
const obtenerEncargados = async (req, res) => {
  try {
    const { nombre } = req.query; 
    
    const query = {};
    if (nombre) {
      query.nombre = new RegExp(nombre, 'i');
    }

    const encargados = await Encargado.find(query);
    res.status(200).json(encargados);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los encargados', error: error.message });
  }
};

// Actualizar un encargado
const actualizarEncargado = async (req, res) => {
  try {
    const encargado = await Encargado.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // esto nos devuelve el documento actualizado
    );
    if (!encargado) {
      return res.status(404).json({ message: 'Encargado no encontrado' });
    }
    res.status(200).json({ message: 'Encargado actualizado', data: encargado });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'El DPI ingresado ya existe' });
    }
    res.status(500).json({ message: 'Error al actualizar el encargado', error: error.message });
  }
};

// Eliminar un encargado
const eliminarEncargado = async (req, res) => {
  try {
    const { id } = req.params;

    // Buscar si el encargado está asignado a algún proyecto
    const proyectoAsignado = await Proyecto.findOne({ encargado_id: id });

    if (proyectoAsignado) {
      return res.status(400).json({ 
        message: `No se puede eliminar. El encargado está asignado al proyecto: "${proyectoAsignado.nombre}"` 
      });
    }

    // Si no está asignado, eliminar
    const encargado = await Encargado.findByIdAndDelete(id);
    if (!encargado) {
      return res.status(404).json({ message: 'Encargado no encontrado' });
    }

    res.status(200).json({ message: 'Encargado eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el encargado', error: error.message });
  }
};

export { crearEncargado, obtenerEncargados, actualizarEncargado, eliminarEncargado };