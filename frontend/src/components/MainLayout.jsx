// frontend/src/components/MainLayout.jsx
import React from 'react';
import { Outlet, Link as RouterLink } from 'react-router-dom';
import {
  AppBar, Box, CssBaseline, Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Typography
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People'; // Ícono para Encargados
import AccountTreeIcon from '@mui/icons-material/AccountTree'; // Ícono para Proyectos

const drawerWidth = 240;

// Los enlaces del menú
const menuItems = [
  { text: 'Proyectos', icon: <AccountTreeIcon />, path: '/proyectos' },
  { text: 'Encargados', icon: <PeopleIcon />, path: '/encargados' },
];

const MainLayout = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      {/* Barra Superior (AppBar) */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Proyecto Benéfico
          </Typography>
        </Toolbar>
      </AppBar>
      
      {/* Menú Lateral (Drawer) */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar /> {/* Un espacio para que el contenido no quede debajo del AppBar */}
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton component={RouterLink} to={item.path}>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      
      {/* Contenido Principal de la Página */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          bgcolor: 'background.default',
          minHeight: '100vh',
        }}
      >
        <Toolbar /> {/* Otro espacio para el contenido */}
        
        {/* 'Outlet' renderizará la página actual (Proyectos, Encargados, etc.) */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;