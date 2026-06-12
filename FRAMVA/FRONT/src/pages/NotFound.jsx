import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    document.title = "Página No Encontrada | FRAMVA";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div style={{
      backgroundColor: '#F8F7F4',
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      textAlign: 'center'
    }}>
      <div style={{
        backgroundColor: 'rgba(212, 175, 55, 0.08)',
        padding: '1.5rem',
        borderRadius: '50%',
        color: '#D4AF37',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem'
      }}>
        <AlertTriangle size={48} strokeWidth={1.5} />
      </div>

      <h1 style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '4.5rem',
        fontWeight: '400',
        color: '#1A1A1A',
        margin: '0 0 0.5rem 0',
        letterSpacing: '2px'
      }}>
        404
      </h1>

      <h2 style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '2rem',
        fontWeight: '400',
        color: '#1A1A1A',
        margin: '0 0 1rem 0'
      }}>
        Página No Encontrada
      </h2>

      <p style={{
        fontFamily: 'Poppins, sans-serif',
        fontSize: '1rem',
        color: '#6E6A64',
        maxWidth: '450px',
        lineHeight: '1.6',
        margin: '0 auto 2.5rem',
        fontWeight: '300'
      }}>
        Lo sentimos, la página que estás buscando no existe o ha sido trasladada a otra dirección.
      </p>

      <Link
        to="/"
        style={{
          backgroundColor: '#1A1A1A',
          color: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          fontSize: '0.8rem',
          fontWeight: '600',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          padding: '14px 40px',
          textDecoration: 'none',
          border: '1px solid #1A1A1A',
          transition: 'all 0.3s ease',
          display: 'inline-block'
        }}
        className="btn-404-home"
      >
        Volver al Inicio
      </Link>

      <style>{`
        .btn-404-home:hover {
          background-color: #D4AF37 !important;
          border-color: #D4AF37 !important;
          color: #0F0E0D !important;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
        }
      `}</style>
    </div>
  );
}
