import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layouts
import MainLayout from '../layouts/MainLayout';

// Pages
import Home from '../pages/Home';
import Catalog from '../pages/Catalog';
import ProductDetail from '../pages/ProductDetail';
import Login from '../pages/Login';
import MyReservations from '../pages/MyReservations';
import AdminPanel from '../pages/AdminPanel';
import Historia from '../pages/Historia';
import NotFound from '../pages/NotFound';

// Componente para proteger rutas de clientes
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: '/mis-reservas' }} />;
  }
  
  return children;
};

// Componente para proteger rutas de administrador
const AdminRoute = ({ children }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'auditor')) {
    return <Navigate to="/login" replace state={{ from: '/admin' }} />;
  }
  
  return children;
};

export default function AppRoutes() {
  return (
    <Routes>
      {/* RUTAS PÚBLICAS CON NAVBAR Y FOOTER */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="catalogo" element={<Catalog />} />
        <Route path="producto/:id" element={<ProductDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="historia" element={<Historia />} />
        
        {/* RUTA DE RESERVAS DE CLIENTE PROTEGIDA */}
        <Route 
          path="mis-reservas" 
          element={
            <ProtectedRoute>
              <MyReservations />
            </ProtectedRoute>
          } 
        />

        {/* RUTA 404 NO ENCONTRADO */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* RUTA DE PANEL DE ADMINISTRADOR PROTEGIDA (Usa su propio AdminLayout interno) */}
      <Route 
        path="/admin" 
        element={
          <AdminRoute>
            <AdminPanel />
          </AdminRoute>
        } 
      />
    </Routes>
  );
}
