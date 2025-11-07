// frontend/src/pages/ProyectosPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- Para navegar a Familias
import apiClient from '../services/apiClient';
import ProyectoModal from '../components/ProyectoModal';
import {
  Box, Button, Typography, Paper, CircularProgress, Alert,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Tooltip, TextField, Chip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FamilyIcon from '@mui/icons-material/PeopleOutline'; // Ícono para "Ver Familias"

const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  try {
    return new Date(dateString).toISOString().split('T')[0];
  } catch (e) {
    return '';
  }
};

const ProyectosPage = () => {
  const [proyectos, setProyectos] = useState([]);
  const [encargados, setEncargados] = useState([]); // <-- Nuevo estado para el dropdown
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [proyectoAEditar, setProyectoAEditar] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate(); // <-- Hook para navegar

  // --- 1. FUNCIÓN PARA CARGAR PROYECTOS ---
  const fetchProyectos = async (searchTerm) => {
    try {
      setLoading(true);
      setError('');
      const { data } = await apiClient.get('/proyectos', {
        params: { nombre: searchTerm }
      });
      setProyectos(data);
    } catch (err) {
      setError('Error al cargar los proyectos');
    } finally {
      setLoading(false);
    }
  };

  // --- 2. FUNCIÓN PARA CARGAR ENCARGADOS (para el modal) ---
  const fetchEncargados = async () => {
    try {
      const { data } = await apiClient.get('/encargados');
      setEncargados(data);
    } catch (err) {
      setError('Error al cargar la lista de encargados');
    }
  };

  // --- 3. useEffect (Carga Inicial) ---
  useEffect(() => {
    fetchEncargados(); // Carga los encargados 1 vez
  }, []);
  
  // --- 4. useEffect (Búsqueda en Vivo con Debounce) ---
  useEffect(() => {
    const timerId = setTimeout(() => {
      fetchProyectos(busqueda);
    }, 300);
    
    return () => clearTimeout(timerId);
  }, [busqueda]);

  // --- 5. FUNCIONES PARA EL MODAL ---
  const handleOpenModal = (proyecto = null) => {
    setProyectoAEditar(proyecto);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setProyectoAEditar(null);
  };
  const handleSaveProyecto = async (datosProyecto) => {
    try {
      if (proyectoAEditar) {
        await apiClient.put(`/proyectos/${proyectoAEditar._id}`, datosProyecto);
      } else {
        await apiClient.post('/proyectos', datosProyecto);
      }
      setBusqueda(''); // Limpia la búsqueda
      fetchProyectos(''); // Recarga la lista completa
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar el proyecto');
    }
  };
  
  // --- 6. FUNCIÓN DE NAVEGACIÓN ---
  const handleVerFamilias = (proyectoId) => {
    navigate(`/proyectos/${proyectoId}/familias`);
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Gestión de Proyectos</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenModal()}
        >
          Agregar Proyecto
        </Button>
      </Box>

      {/* --- Barra de Búsqueda --- */}
      <Box mb={2}>
        <TextField 
          label="Buscar por nombre de proyecto..." 
          variant="outlined" 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          fullWidth
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      
      {loading && <CircularProgress size={24} sx={{ mx: 'auto', display: 'block' }} />}

      {/* --- Tabla de Datos --- */}
      <TableContainer component={Paper} sx={{ opacity: loading ? 0.7 : 1 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre del Proyecto</TableCell>
              <TableCell>Encargado</TableCell>
              <TableCell>Fecha Inicio</TableCell>
              <TableCell>Fecha Fin</TableCell>
              <TableCell>Presupuesto (Q)</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {proyectos.map((proyecto) => (
              <TableRow key={proyecto._id}>
                <TableCell>{proyecto.nombre}</TableCell>
                {/* Gracias al .populate() del backend, podemos hacer esto: */}
                <TableCell>{proyecto.encargado_id?.nombre || 'N/A'}</TableCell>
                <TableCell>{formatDateForInput(proyecto.fechaInicio)}</TableCell>
                <TableCell>{formatDateForInput(proyecto.fechaFin)}</TableCell>
                <TableCell align="right">{proyecto.presupuesto.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip 
                    label={proyecto.finalizado ? 'Finalizado' : 'Activo'}
                    color={proyecto.finalizado ? 'default' : 'success'}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Tooltip title="Actualizar Proyecto">
                    <IconButton color="primary" onClick={() => handleOpenModal(proyecto)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  {/* --- Botón de Navegación --- */}
                  <Tooltip title="Ver Familias Beneficiadas">
                    <IconButton color="default" onClick={() => handleVerFamilias(proyecto._id)}>
                      <FamilyIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* --- El Modal --- */}
      <ProyectoModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveProyecto}
        proyecto={proyectoAEditar}
        encargados={encargados} // <-- Le pasamos la lista de encargados
      />
    </Box>
  );
};

export default ProyectosPage;