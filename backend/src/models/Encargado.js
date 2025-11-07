import mongoose from 'mongoose';

const EncargadoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
  },
  direccion: {
    type: String,
    trim: true,
  },
  dpi: {
    type: String,
    required: [true, 'El DPI es obligatorio'],
    unique: true,
    trim: true,
  },
}, { timestamps: true });

const Encargado = mongoose.model('Encargado', EncargadoSchema);
export default Encargado;