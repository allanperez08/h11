// frontend/src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importamos el Layout y las páginas
import MainLayout from './components/MainLayout';
import EncargadosPage from './pages/EncargadosPage';
import ProyectosPage from './pages/ProyectosPage';
import FamiliasPage from './pages/FamiliasPage';

function App() {
  return (
    <Routes>
      {/* Todas las rutas principales usarán el MainLayout */}
      <Route path="/" element={<MainLayout />}>
        {/* Redirige la ruta raíz a /proyectos */}
        <Route index element={<Navigate to="/proyectos" replace />} />
        
        <Route path="proyectos" element={<ProyectosPage />} />
        <Route path="encargados" element={<EncargadosPage />} />
        
        {/* Esta es la ruta de "detalle" para ver las familias */}
        <Route path="proyectos/:id/familias" element={<FamiliasPage />} />
      </Route>
    </Routes>
  );
}

export default App;