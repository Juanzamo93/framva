import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: 'var(--background)'
    }}>
      {/* NAVBAR */}
      <Navbar />

      {/* RENDERED ROUTE CONTENT */}
      <main style={{ flexGrow: 1 }}>
        <Outlet />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
