import * as React from 'react';
import { styled, ThemeProvider,createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';

import CssBaseline from '@mui/material/CssBaseline';

import TopHeader from './Components/TopHeader';
import SideBar from './Components/SideBar';
import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import Dashboard from './Pages/dashboard/DashBoard';
import Team from './Pages/team/Team';
import CreateUser from './Pages/Form/Form';
import { UserProvider } from './context/UserContext';
import FAQ from './Pages/FAQ/FAQ';
import Bar from './Pages/BarChart/Bar';
import PieChart from './Pages/PieChart/PieChart';
import { AuthProvider } from './context/AuthContext';
 const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
  }));
  

export default function MiniDrawer() {
  const [open, setOpen] = React.useState(false);
  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
const [mode, setMode] = useState(localStorage.getItem('currentMode')|| 'light');

  const theme = createTheme({
    palette: {
      mode: mode, 
    },
  });

  const toggleMode = () => {
    localStorage.setItem('currentMode',theme.palette.mode === "dark" ? "light" : "dark")
    setMode(prev => (prev === "light" ? "dark" : "light"));
  };
  
  return (
    <AuthProvider>
    <UserProvider>
    <ThemeProvider theme={theme} >
        
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
     
     <TopHeader handleDrawerOpen={handleDrawerOpen} open={open} toggleMode={toggleMode}/>



    <SideBar handleDrawerClose={handleDrawerClose} open={open} />


      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        <Routes>
      <Route path="/" element={<Dashboard />} />
      
      <Route path="/team" element={<Team />} />
      <Route path="/profile" element={<CreateUser />} />
      <Route path="/help" element={<FAQ />} />
      <Route path="/bar" element={<Bar />} />
      <Route path="/pie" element={<PieChart />} />
    </Routes>
      </Box>
    </Box>
    </ThemeProvider>
</UserProvider>
</AuthProvider>
  );
}