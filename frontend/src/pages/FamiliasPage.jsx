// frontend/src/pages/FamiliasPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // <-- Hooks para leer la URL
import apiClient from '../services/apiClient';
import FamiliaModal from '../components/FamiliaModal';
import {
  Box, Button, Typography, Paper, CircularProgress, Alert,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Tooltip
  // Se eliminó 'Chip' de esta lista
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';

const FamiliasPage = () => {
  const [proyecto, setProyecto] = useState(null); // Estado para guardar el proyecto completo
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [familiaAEditar, setFamiliaAEditar] = useState(null);
  
  const { id: proyectoId } = useParams(); // <-- Lee el ID del proyecto de la URL
  const navigate = useNavigate(); // <-- Hook para navegar

  // --- 1. FUNCIÓN PARA CARGAR DATOS ---
  const fetchProyectoConFamilias = async () => {
    try {
      setLoading(true);
      setError('');
      // Hacemos un 'find' del proyecto
      const { data } = await apiClient.get('/proyectos'); 
      const proyectoEncontrado = data.find(p => p._id === proyectoId);

      if (proyectoEncontrado) {
        setProyecto(proyectoEncontrado);
      } else {
        setError('Proyecto no encontrado');
      }
    } catch (err) {
      setError('Error al cargar el proyecto');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProyectoConFamilias();
  }, [proyectoId]); // Se ejecuta si el ID de la URL cambia

  // --- 2. FUNCIONES PARA EL MODAL ---
  const handleOpenModal = (familia = null) => {
    setFamiliaAEditar(familia);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFamiliaAEditar(null);
  };

  // --- 3. FUNCIÓN PARA GUARDAR (Insertar / Actualizar Incrustado) ---
  const handleSaveFamilia = async (datosFamilia) => {
    try {
      let respuesta;
      if (familiaAEditar) {
        // Actualizar (PUT a la ruta anidada)
        respuesta = await apiClient.put(
          `/proyectos/${proyectoId}/familias/${familiaAEditar._id}`, 
          datosFamilia
        );
      } else {
        // Insertar (POST a la ruta anidada)
        respuesta = await apiClient.post(
          `/proyectos/${proyectoId}/familias`, 
          datosFamilia
        );
      }
      // El backend nos devuelve el PROYECTO actualizado
      setProyecto(respuesta.data.data);
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar la familia');
    }
  };

  // --- FUNCIÓN DE ELIMINAR ---
  const handleDeleteFamilia = async (familiaId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar a esta familia?')) {
      try {
        const { data } = await apiClient.delete(
          `/proyectos/${proyectoId}/familias/${familiaId}`
        );
        // El backend nos devuelve el proyecto actualizado, lo ponemos en el estado
        setProyecto(data.data); 
      } catch (err) {
        setError(err.response?.data?.message || 'Error al eliminar la familia');
      }
    }
  };
  
  // --- 4. RENDERIZADO DE LA PÁGINA ---
  if (loading) {
    return <CircularProgress sx={{ display: 'block', margin: '100px auto' }} />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!proyecto) {
    return <Alert severity="info">Proyecto no encontrado.</Alert>;
  }

  // Si todo está bien, mostramos la página
  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/proyectos')} // Botón para volver
        sx={{ mb: 2 }}
      >
        Volver a Proyectos
      </Button>
      
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Familias del Proyecto: {proyecto.nombre}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenModal()}
        >
          Agregar Familia
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}

      {/* --- Tabla de Familias Incrustadas (Modificada) --- */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Dirección</TableCell>
              <TableCell>Ingreso Mensual (Q)</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {proyecto.familiasBeneficiadas.map((familia) => (
              <TableRow key={familia._id}>
                <TableCell>{familia.direccion}</TableCell>
                <TableCell align="right">{familia.ingresoMensual.toFixed(2)}</TableCell>
                <TableCell>
                  <Tooltip title="Actualizar Familia">
                    <IconButton color="primary" onClick={() => handleOpenModal(familia)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Eliminar Familia">
                    <IconButton color="error" onClick={() => handleDeleteFamilia(familia._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* --- El Modal --- */}
      <FamiliaModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveFamilia}
        familia={familiaAEditar}
      />
    </Box>
  );
};

export default FamiliasPage;