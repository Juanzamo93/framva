import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, User, LayoutDashboard, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };


  return (
    <nav style={{
      backgroundColor: '#0F0E0D', // Solid deep warm black from reference
      position: 'relative',
      borderBottom: '1px solid rgba(197, 165, 114, 0.15)',
      boxShadow: '0 4px 30px rgba(0,0,0,0.3)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '90px' // Slightly taller for elegant presence
      }}>
        {/* LOGO */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Monograma df en Oro */}
          <svg width="45" height="45" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <path d="M50 35C50 35 55 24 68 24C74 24 78 28 78 32" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M50 35V75C50 82 44 85 36 85" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M50 55C38 55 28 62 28 72C28 81 38 87 50 87" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M38 45H68" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
          </svg>
          
          {/* Línea Divisora Vertical */}
          <div style={{ height: '35px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.3)' }}></div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{
              fontFamily: 'var(--font-title)',
              color: 'var(--white)',
              fontSize: '1.9rem',
              fontWeight: '400',
              letterSpacing: '2px',
              lineHeight: 1
            }}>FRAMVA</span>
            <span style={{
              color: '#C5A572',
              fontSize: '0.6rem',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: '400'
            }}>Calzados Don Francisco</span>
          </div>
        </Link>

        {/* NAVIGATION LINKS */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '3rem'
        }} className="desktop-menu">
          <NavLink to="/" style={({ isActive }) => ({
            color: isActive ? 'var(--white)' : '#A29D95',
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            fontWeight: '400',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            position: 'relative',
            padding: '0.5rem 0'
          })} className={({ isActive }) => isActive ? 'nav-link-active' : ''}>
            Inicio
            {location.pathname === '/' && (
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: '25%',
                right: '25%',
                height: '2px',
                backgroundColor: 'var(--accent)'
              }} />
            )}
          </NavLink>
          
          <NavLink to="/catalogo" style={({ isActive }) => ({
            color: isActive ? 'var(--white)' : '#A29D95',
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            fontWeight: '400',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            position: 'relative',
            padding: '0.5rem 0'
          })} className={({ isActive }) => isActive ? 'nav-link-active' : ''}>
            Catálogo
            {location.pathname === '/catalogo' && (
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: '25%',
                right: '25%',
                height: '2px',
                backgroundColor: 'var(--accent)'
              }} />
            )}
          </NavLink>

          <NavLink to="/historia" style={({ isActive }) => ({
            color: isActive ? 'var(--white)' : '#A29D95',
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            fontWeight: '400',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            position: 'relative',
            padding: '0.5rem 0'
          })} className={({ isActive }) => isActive ? 'nav-link-active' : ''}>
            Historia
            {location.pathname === '/historia' && (
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: '25%',
                right: '25%',
                height: '2px',
                backgroundColor: 'var(--accent)'
              }} />
            )}
          </NavLink>

          {currentUser && currentUser.role === 'customer' && (
            <NavLink to="/mis-reservas" style={({ isActive }) => ({
              color: isActive ? 'var(--white)' : '#A29D95',
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              fontWeight: '400',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            })}>
              Reservas
            </NavLink>
          )}

          {currentUser && (currentUser.role === 'admin' || currentUser.role === 'auditor') && (
            <NavLink to="/admin" style={({ isActive }) => ({
              color: isActive ? 'var(--white)' : '#A29D95',
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              fontWeight: '400',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            })}>
              Admin
            </NavLink>
          )}
        </div>

        {/* AUTH ACTION ON RIGHT */}
        <div style={{
          display: 'none',
          alignItems: 'center',
          gap: '1.25rem'
        }} className="desktop-menu-auth">
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span style={{ color: 'var(--white)', fontSize: '0.8rem', fontWeight: 500 }}>
                  {currentUser.name}
                </span>
                <span style={{ color: 'var(--accent)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {currentUser.role === 'admin' ? 'Gestor' : (currentUser.role === 'auditor' ? 'Auditor' : 'Cliente')}
                </span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline-gold" style={{ padding: '0.5rem 1rem', textTransform: 'uppercase', fontSize: '0.75rem', gap: '0.4rem' }}>
                <LogOut size={13} /> Salir
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline-gold" style={{ 
              padding: '0.65rem 1.75rem', 
              fontSize: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              textTransform: 'none',
              letterSpacing: '1px'
            }}>
              <User size={15} style={{ color: 'var(--accent)' }} /> Iniciar Sesión
            </Link>
          )}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button onClick={() => setIsOpen(!isOpen)} style={{
          backgroundColor: 'transparent',
          border: 'none',
          color: 'var(--primary)',
          cursor: 'pointer',
          display: 'block'
        }} className="mobile-toggle-btn">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE NAV DROPDOWN */}
      {isOpen && (
        <div style={{
          backgroundColor: '#0F0E0D',
          borderTop: '1px solid rgba(197, 165, 114, 0.15)',
          padding: '1.5rem 2rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          position: 'absolute',
          top: '90px',
          left: 0,
          right: 0,
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          zIndex: 999
        }} className="mobile-dropdown">
          <Link to="/" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Inicio</Link>
          <Link to="/catalogo" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Catálogo</Link>
          <Link to="/historia" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Historia</Link>
          
          {currentUser && currentUser.role === 'customer' && (
            <Link to="/mis-reservas" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
              Mis Reservas
            </Link>
          )}

          {currentUser && (currentUser.role === 'admin' || currentUser.role === 'auditor') && (
            <Link to="/admin" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>
              Panel Admin
            </Link>
          )}

          <hr style={{ borderColor: 'rgba(197, 165, 114, 0.15)', margin: '0.5rem 0' }} />

          {currentUser ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={{ color: 'var(--white)', fontSize: '0.85rem', fontWeight: 500 }}>{currentUser.name}</div>
                <div style={{ color: 'var(--accent)', fontSize: '0.7rem', textTransform: 'uppercase' }}>{currentUser.role === 'admin' ? 'Gestor' : (currentUser.role === 'auditor' ? 'Auditor' : 'Cliente')}</div>
              </div>
              <button onClick={handleLogout} className="btn btn-outline-gold" style={{ width: '100%', justifyContent: 'center' }}>
                <LogOut size={14} /> Cerrar Sesión
              </button>
            </div>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} className="btn btn-outline-gold" style={{ width: '100%', justifyContent: 'center' }}>
              <User size={15} /> Iniciar Sesión
            </Link>
          )}
        </div>
      )}

      {/* Inline styles for responsive displays */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-menu { display: flex !important; }
          .desktop-menu-auth { display: flex !important; }
          .mobile-toggle-btn { display: none !important; }
          .mobile-dropdown { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
