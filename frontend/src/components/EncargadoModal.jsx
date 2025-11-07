// frontend/src/components/EncargadoModal.jsx
import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, Grid
} from '@mui/material';

// 'encargado' será null si es para crear, o un objeto si es para editar
const EncargadoModal = ({ open, onClose, onSave, encargado }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    direccion: '',
    dpi: '',
  });

  // Este useEffect se activa cuando el 'encargado' (prop) cambia
  useEffect(() => {
    if (encargado) {
      // Si estamos editando, llenamos el formulario con sus datos
      setFormData({
        nombre: encargado.nombre || '',
        direccion: encargado.direccion || '',
        dpi: encargado.dpi || '',
      });
    } else {
      // Si estamos creando, reseteamos el formulario
      setFormData({
        nombre: '',
        direccion: '',
        dpi: '',
      });
    }
  }, [encargado, open]); // Se ejecuta cada vez que 'encargado' u 'open' cambian

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // Llama a la función onSave (que vivirá en la página)
    onSave(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{encargado ? 'Editar Encargado' : 'Agregar Nuevo Encargado'}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              name="nombre"
              label="Nombre Completo"
              value={formData.nombre}
              onChange={handleChange}
              fullWidth
              required
              autoFocus
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="dpi"
              label="DPI"
              value={formData.dpi}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="direccion"
              label="Dirección"
              value={formData.direccion}
              onChange={handleChange}
              fullWidth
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

export default EncargadoModal;