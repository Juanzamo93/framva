import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Tag, 
  CalendarCheck, 
  Users, 
  ClipboardList, 
  Home, 
  LogOut, 
  Menu, 
  X,
  UserCheck
} from 'lucide-react';

export default function AdminLayout({ children, activeTab, setActiveTab }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    ...(currentUser?.role === 'admin' ? [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
      { id: 'productos', label: 'Productos', icon: <ShoppingBag size={18} /> },
      { id: 'categorias', label: 'Categorías', icon: <Tag size={18} /> },
      { id: 'reservas', label: 'Reservas', icon: <CalendarCheck size={18} /> },
      { id: 'usuarios', label: 'Usuarios', icon: <Users size={18} /> }
    ] : []),
    ...(currentUser?.role === 'auditor' ? [
      { id: 'auditoria', label: 'Auditoría', icon: <ClipboardList size={18} /> }
    ] : [])
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#F8F7F4', // Brand clear cream
      position: 'relative'
    }}>
      
      {/* MOBILE HEADER FOR SIDEBAR TOGGLE */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '60px',
        backgroundColor: 'var(--dark)',
        display: 'none',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        zIndex: 999,
        borderBottom: '1px solid var(--accent)'
      }} className="admin-mobile-header">
        <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-title)', fontSize: '1.25rem', fontWeight: 700 }}>
          FRAMVA Admin
        </span>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{ backgroundColor: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* SIDEBAR PANEL */}
      <aside style={{
        width: '260px',
        backgroundColor: 'var(--dark)',
        color: 'var(--primary)',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(212, 175, 55, 0.15)',
        zIndex: 1000,
        transition: 'var(--transition)'
      }} className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        
        {/* LOGO AREA */}
        <div style={{
          padding: '2rem 1.5rem',
          borderBottom: '1px solid rgba(216, 205, 186, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <h2 style={{
            fontFamily: 'var(--font-title)',
            color: 'var(--accent)',
            fontSize: '1.6rem',
            fontWeight: 700,
            letterSpacing: '1.5px'
          }}>FRAMVA</h2>
          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--background)', opacity: 0.6 }}>
            Panel de Administración
          </span>
        </div>

        {/* NAVIGATION LINKS */}
        <nav style={{ padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.85rem 1.25rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: activeTab === item.id ? 'var(--accent)' : 'transparent',
                color: activeTab === item.id ? 'var(--dark)' : 'var(--primary)',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                fontSize: '0.9rem',
                fontWeight: activeTab === item.id ? '600' : '400',
                transition: 'var(--transition)'
              }}
              className="sidebar-btn"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* BOTTOM ACCENT ACTIONS */}
        <div style={{
          padding: '1.5rem 1rem',
          borderTop: '1px solid rgba(216, 205, 186, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.75rem 1.25rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            color: 'var(--primary)'
          }} onMouseOver={e => e.target.style.color = 'var(--accent)'} onMouseOut={e => e.target.style.color = 'var(--primary)'}>
            <Home size={16} />
            Volver a Tienda
          </Link>
          
          <button 
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              color: '#F28B82', // reddish for alerts
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left'
            }}
          >
            <LogOut size={16} />
            Cerrar Sesión
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT INNER VIEWS */}
      <div style={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        height: '100vh',
        width: 'calc(100% - 260px)'
      }} className="admin-body-area">
        
        {/* TOP STATUS BAR */}
        <header style={{
          height: '70px',
          backgroundColor: 'var(--white)',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2.5rem',
          flexShrink: 0
        }} className="admin-topbar">
          <h1 style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-title)', textTransform: 'capitalize' }}>
            {activeTab}
          </h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <UserCheck size={16} />
              <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>Conexión Segura</span>
            </div>
            
            <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-color)' }}></div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--dark)' }}>
                {currentUser?.name || 'Administrador'}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--medium-gray)' }}>
                {currentUser?.email}
              </span>
            </div>
          </div>
        </header>

        {/* CONTAINER VIEWPORT */}
        <main style={{ padding: '2.5rem', flexGrow: 1 }} className="admin-viewport">
          {children}
        </main>

      </div>

      {/* RESPONSIVE CSS STYLING OVERRIDES */}
      <style>{`
        @media (max-width: 768px) {
          .admin-mobile-header { display: flex !important; }
          .admin-topbar { display: none !important; }
          .admin-sidebar {
            position: absolute;
            top: 60px;
            bottom: 0;
            left: -260px;
            width: 260px;
            height: calc(100vh - 60px);
            z-index: 1001;
          }
          .admin-sidebar.open {
            left: 0;
          }
          .admin-body-area {
            width: 100% !important;
            padding-top: 60px;
          }
          .admin-viewport {
            padding: 1.5rem !important;
          }
          .sidebar-btn:hover {
            padding-left: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
