import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import Dashboard from './pages/Dashboard';
import Overview from './pages/Overview';
import Products from './pages/Products';
import Users from './pages/Users';
import './App.css';

function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard><Overview /></Dashboard>} />
          <Route path="/products" element={<Dashboard><Products /></Dashboard>} />
          <Route path="/users" element={<Dashboard><Users /></Dashboard>} />
        </Routes>
      </BrowserRouter>
    </DashboardProvider>
  );
}

export default App;
