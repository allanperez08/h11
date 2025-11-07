// frontend/src/components/FamiliaModal.jsx
import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, Grid,
  InputAdornment
} from '@mui/material';

const FamiliaModal = ({ open, onClose, onSave, familia }) => {
  const [direccion, setDireccion] = useState('');
  const [ingresoMensual, setIngresoMensual] = useState(0);

  useEffect(() => {
    if (familia) {
      // Modo Edición
      setDireccion(familia.direccion || '');
      setIngresoMensual(familia.ingresoMensual || 0);
    } else {
      // Modo Creación
      setDireccion('');
      setIngresoMensual(0);
    }
  }, [familia, open]);

  const handleSubmit = () => {
    // Prepara el objeto de familia (sin integrantes)
    const datosFamilia = {
      direccion,
      ingresoMensual: Number(ingresoMensual),
    };
    
    if (familia?._id) {
      datosFamilia._id = familia._id; // Mantiene el ID para la actualización
    }

    onSave(datosFamilia);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{familia ? 'Editar Familia' : 'Agregar Nueva Familia'}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              name="direccion"
              label="Dirección de la Familia"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              fullWidth required autoFocus
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="ingresoMensual"
              label="Ingreso Mensual"
              type="number"
              value={ingresoMensual}
              onChange={(e) => setIngresoMensual(e.target.value)}
              fullWidth required
              InputProps={{
                startAdornment: <InputAdornment position="start">Q</InputAdornment>,
              }}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained">Guardar Familia</Button>
      </DialogActions>
    </Dialog>
  );
};

export default FamiliaModal;