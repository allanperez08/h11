// frontend/src/pages/EncargadosPage.jsx
import React, { useState, useEffect } from 'react';
import apiClient from '../services/apiClient'; // Nuestro conector API
import EncargadoModal from '../components/EncargadoModal'; // El modal que creamos
import {
  Box, Button, Typography, Paper, CircularProgress, Alert,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Tooltip, TextField
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const EncargadosPage = () => {
  const [encargados, setEncargados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [encargadoAEditar, setEncargadoAEditar] = useState(null);
  
  // --- 1. ESTADO DE BÚSQUEDA (SIN CAMBIOS) ---
  const [busqueda, setBusqueda] = useState('');

  // --- 2. FUNCIÓN PARA CARGAR DATOS (SIN CAMBIOS) ---
  // Esta función ahora depende 100% del estado 'busqueda'
  const fetchEncargados = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await apiClient.get('/encargados', {
        params: { nombre: busqueda } 
      });
      setEncargados(data);
    } catch (err) {
      setError('Error al cargar los encargados');
    } finally {
      setLoading(false);
    }
  };

  // --- 3. useEffect MODIFICADO (AQUÍ ESTÁ LA MAGIA) ---
  // Este useEffect ahora "escucha" los cambios en 'busqueda'
  useEffect(() => {
    // Se establece un temporizador
    const timerId = setTimeout(() => {
      fetchEncargados(); // Llama a la API
    }, 300); // Espera 300ms después de la última tecla presionada

    // Función de limpieza:
    // Si el usuario sigue escribiendo, se cancela el temporizador anterior
    return () => {
      clearTimeout(timerId);
    };
  }, [busqueda]); // Se vuelve a ejecutar CADA VEZ que 'busqueda' cambia

  // --- 4. FUNCIONES PARA EL MODAL (SIN CAMBIOS) ---
  const handleOpenModal = (encargado = null) => {
    setEncargadoAEditar(encargado);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEncargadoAEditar(null);
  };
  const handleSaveEncargado = async (datosEncargado) => {
    try {
      if (encargadoAEditar) {
        await apiClient.put(`/encargados/${encargadoAEditar._id}`, datosEncargado);
      } else {
        await apiClient.post('/encargados', datosEncargado);
      }
      // Al guardar, limpiamos la búsqueda para mostrar la lista actualizada
      setBusqueda(''); 
      // fetchEncargados() se disparará automáticamente por el useEffect
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar el encargado');
    }
  };

  // --- NUEVA FUNCIÓN DE ELIMINAR ---
const handleDeleteEncargado = async (id) => {
  if (window.confirm('¿Estás seguro de que quieres eliminar a este encargado?')) {
    try {
      await apiClient.delete(`/encargados/${id}`);
      fetchEncargados(); // Recarga la lista
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar el encargado');
    }
  }
};
  
  // --- 5. RENDERIZADO DE LA PÁGINA (MODIFICADO) ---
  // Ya no mostramos 'loading' en la carga inicial,
  // para que la tabla no desaparezca al teclear.
  // El CircularProgress se puede añadir en otro lado si se desea.

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Gestión de Encargados</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenModal()}
        >
          Agregar Encargado
        </Button>
      </Box>

      {/* --- Barra de Búsqueda (Simplificada) --- */}
      <Box mb={2}>
        <TextField 
          label="Buscar por nombre" 
          variant="outlined" 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)} // Solo actualiza el estado
          fullWidth
        />
        {/* El botón "Buscar" y onKeyPress se eliminaron */}
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      
      {loading && <CircularProgress size={24} sx={{ mx: 'auto', display: 'block' }} />}

      {/* --- Tabla de Datos --- */}
      <TableContainer component={Paper} sx={{ opacity: loading ? 0.7 : 1 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre Completo</TableCell>
              <TableCell>DPI</TableCell>
              <TableCell>Dirección</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {encargados.map((encargado) => (
              <TableRow key={encargado._id}>
                <TableCell>{encargado.nombre}</TableCell>
                <TableCell>{encargado.dpi}</TableCell>
                <TableCell>{encargado.direccion}</TableCell>
                <TableCell>
                  <Tooltip title="Actualizar Encargado">
                    <IconButton color="primary" onClick={() => handleOpenModal(encargado)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Eliminar Encargado">
                    <IconButton color="error" onClick={() => handleDeleteEncargado(encargado._id)}>
                        <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* --- El Modal (Sin cambios) --- */}
      <EncargadoModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveEncargado}
        encargado={encargadoAEditar}
      />
    </Box>
  );
};

export default EncargadosPage;