import mongoose from 'mongoose';
const { Schema } = mongoose;

// Colección de Proyectos
const ProyectoSchema = new Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del proyecto es obligatorio'],
    trim: true,
  },
  fechaInicio: { type: Date, required: true },
  fechaFin: { type: Date, required: true },
  presupuesto: { type: Number, required: true },
  finalizado: { type: Boolean, default: false },
  
  // Referencia al Encargado del Proyecto
  encargado_id: {
    type: Schema.Types.ObjectId,
    ref: 'Encargado',
    required: true,
  },
  
  // Incrustacion de Familias Beneficiadas
  familiasBeneficiadas: [
    {
      direccion: { type: String, required: true, trim: true },
      ingresoMensual: { type: Number, required: true, default: 0 },
    }
  ],
  
}, { timestamps: true });

const Proyecto = mongoose.model('Proyecto', ProyectoSchema);
export default Proyecto;