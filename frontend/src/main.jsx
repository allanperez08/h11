// frontend/src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

// Importaciones de Material-UI
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Un tema base simple
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Un azul estándar
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f4f6f8', // Un fondo gris claro
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Envolvemos la App con el Tema de MUI */}
    <ThemeProvider theme={theme}>
      {/* CssBaseline normaliza los estilos del navegador */}
      <CssBaseline />
      {/* Envolvemos la App con el Router para la navegación */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);