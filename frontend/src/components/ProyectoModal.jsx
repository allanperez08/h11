// frontend/src/components/ProyectoModal.jsx
import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, Grid,
  FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel, InputAdornment
} from '@mui/material';

// Formatea una fecha (Date object o string) a 'YYYY-MM-DD' para el input
const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  try {
    return new Date(dateString).toISOString().split('T')[0];
  } catch (e) {
    return '';
  }
};

const ProyectoModal = ({ open, onClose, onSave, proyecto, encargados }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    fechaInicio: '',
    fechaFin: '',
    presupuesto: 0,
    finalizado: false,
    encargado_id: '', // Este será el ID del encargado seleccionado
  });

  useEffect(() => {
    if (proyecto) {
      // Modo Edición: Llenar formulario
      setFormData({
        nombre: proyecto.nombre || '',
        fechaInicio: formatDateForInput(proyecto.fechaInicio),
        fechaFin: formatDateForInput(proyecto.fechaFin),
        presupuesto: proyecto.presupuesto || 0,
        finalizado: proyecto.finalizado || false,
        encargado_id: proyecto.encargado_id?._id || '', // Obtiene el ID del objeto encargado
      });
    } else {
      // Modo Creación: Resetear formulario
      setFormData({
        nombre: '',
        fechaInicio: '',
        fechaFin: '',
        presupuesto: 0,
        finalizado: false,
        encargado_id: '',
      });
    }
  }, [proyecto, open]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{proyecto ? 'Editar Proyecto' : 'Crear Nuevo Proyecto'}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={8}>
            <TextField
              name="nombre"
              label="Nombre del Proyecto"
              value={formData.nombre}
              onChange={handleChange}
              fullWidth required autoFocus
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            {/* Este es el Menú Desplegable (Relación) */}
            <FormControl fullWidth required>
              <InputLabel>Encargado</InputLabel>
              <Select
                name="encargado_id"
                value={formData.encargado_id}
                label="Encargado"
                onChange={handleChange}
              >
                {/* Cargamos la lista de encargados que recibimos por props */}
                {encargados.map((enc) => (
                  <MenuItem key={enc._id} value={enc._id}>
                    {enc.nombre}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              name="fechaInicio"
              label="Fecha de Inicio"
              type="date"
              value={formData.fechaInicio}
              onChange={handleChange}
              fullWidth required
              InputLabelProps={{ shrink: true }} // Mantiene la etiqueta arriba
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              name="fechaFin"
              label="Fecha de Fin"
              type="date"
              value={formData.fechaFin}
              onChange={handleChange}
              fullWidth required
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              name="presupuesto"
              label="Presupuesto"
              type="number"
              value={formData.presupuesto}
              onChange={handleChange}
              fullWidth required
              InputProps={{
                startAdornment: <InputAdornment position="start">Q</InputAdornment>,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} alignSelf="center">
            <FormControlLabel
              control={
                <Checkbox
                  name="finalizado"
                  checked={formData.finalizado}
                  onChange={handleChange}
                />
              }
              label="Proyecto Finalizado"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained">Guardar</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProyectoModal;