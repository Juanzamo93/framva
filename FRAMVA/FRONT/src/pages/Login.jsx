import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IMAGES } from '../config/images';
import { ShieldAlert, Info } from 'lucide-react';

export default function Login() {
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [redirectMessage, setRedirectMessage] = useState('');

  // Rutas de retorno
  const from = location.state?.from || '/';
  const infoMessage = location.state?.message || '';

  useEffect(() => {
    document.title = "Iniciar Sesión | FRAMVA";
    if (infoMessage) {
      setRedirectMessage(infoMessage);
    }
    // Si ya está autenticado, redirigir
    if (currentUser) {
      if (currentUser.role === 'admin' || currentUser.role === 'auditor') {
        navigate('/admin');
      } else {
        const target = (from === '/admin' || from === '/login' || from === '/') ? '/mis-reservas' : from;
        navigate(target);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentUser, navigate, from, infoMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setRedirectMessage('');

    if (!username || !password) {
      setErrorMsg('Por favor complete todos los campos.');
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login(username, password);
      if (user.role === 'admin' || user.role === 'auditor') {
        navigate('/admin');
      } else {
        const target = (from === '/admin' || from === '/login' || from === '/') ? '/mis-reservas' : from;
        navigate(target);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Credenciales inválidas. Intente de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'stretch',
      backgroundColor: '#FFFFFF'
    }} className="login-page-wrapper">
      
      {/* COLUMNA IZQUIERDA: HERO IMAGE CON TEXTO SUPERPUESTO */}
      <div style={{
        position: 'relative',
        background: `url(${IMAGES.HERO_MAIN}) no-repeat center center`,
        backgroundSize: 'cover',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '5rem'
      }} className="login-hero-col">
        {/* Overlay oscuro elegante */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(26, 26, 26, 0.55)',
          zIndex: 1
        }} />

        {/* Contenido de texto superpuesto */}
        <div style={{ position: 'relative', zIndex: 2, color: '#FFFFFF', maxWidth: '480px' }}>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '3.6rem',
            fontWeight: '400',
            letterSpacing: '6px',
            lineHeight: 1,
            margin: 0
          }}>
            FRAMVA
          </h1>
          <span style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#D4AF37',
            fontSize: '0.85rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontWeight: '500',
            marginTop: '8px',
            display: 'block'
          }}>
            Calzados Don Francisco
          </span>
          <p style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '1.15rem',
            lineHeight: '1.7',
            fontWeight: '300',
            marginTop: '2.5rem',
            color: '#F8F7F4'
          }}>
            Más de 40 años fabricando calzado de cuero para la mujer boliviana.
          </p>
        </div>
      </div>

      {/* COLUMNA DERECHA: FORMULARIO */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '5rem 3rem',
        backgroundColor: '#FFFFFF'
      }} className="login-form-col">
        
        <div style={{ width: '100%', maxWidth: '380px' }}>
          
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '2.8rem',
            fontWeight: '400',
            color: '#1A1A1A',
            margin: '0 0 0.5rem 0'
          }}>
            Bienvenido
          </h2>
          <p style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '0.95rem',
            color: '#2F2F2F',
            fontWeight: '300',
            marginBottom: '3rem',
            lineHeight: '1.5'
          }}>
            Inicia sesión para gestionar tus reservas.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Mensaje Informativo o Redirección */}
            {redirectMessage && (
              <div style={{
                backgroundColor: 'rgba(212, 175, 55, 0.05)',
                color: '#D4AF37',
                padding: '1rem',
                borderLeft: '3px solid #D4AF37',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.85rem',
                fontFamily: 'Poppins'
              }}>
                <Info size={16} style={{ flexShrink: 0 }} />
                <span>{redirectMessage}</span>
              </div>
            )}

            {/* Mensaje de Error */}
            {errorMsg && (
              <div style={{
                backgroundColor: 'rgba(178, 34, 34, 0.05)',
                color: '#B22222',
                padding: '1rem',
                borderLeft: '3px solid #B22222',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.85rem',
                fontFamily: 'Poppins'
              }}>
                <ShieldAlert size={16} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* CAMPO: USUARIO */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="username-field" style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.8rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#1A1A1A'
              }}>
                Nombre de usuario
              </label>
              <input
                id="username-field"
                type="text"
                placeholder=""
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  padding: '14px 16px',
                  border: '1px solid #EAEAEA',
                  borderRadius: 0,
                  fontSize: '0.95rem',
                  fontFamily: 'Poppins, sans-serif',
                  outline: 'none',
                  backgroundColor: '#FFFFFF',
                  color: '#1A1A1A'
                }}
                className="login-input"
                disabled={isSubmitting}
                required
              />
            </div>

            {/* CAMPO: CONTRASEÑA */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="password-field" style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.8rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#1A1A1A'
              }}>
                Contraseña
              </label>
              <input
                id="password-field"
                type="password"
                placeholder=""
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  padding: '14px 16px',
                  border: '1px solid #EAEAEA',
                  borderRadius: 0,
                  fontSize: '0.95rem',
                  fontFamily: 'Poppins, sans-serif',
                  outline: 'none',
                  backgroundColor: '#FFFFFF',
                  color: '#1A1A1A'
                }}
                className="login-input"
                disabled={isSubmitting}
                required
              />
            </div>

            {/* BOTÓN SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                backgroundColor: '#D4AF37',
                border: 'none',
                color: '#FFFFFF',
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.9rem',
                fontWeight: '600',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                padding: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginTop: '1rem'
              }}
              className="btn-login-submit"
            >
              {isSubmitting ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>

            {/* BANNER DE CREDENCIALES REALES */}
            <div style={{
              marginTop: '2rem',
              padding: '1.25rem',
              backgroundColor: '#F8F7F4',
              border: '1px solid #EAEAEA',
              fontSize: '0.8rem',
              color: '#2F2F2F',
              fontFamily: 'Poppins, sans-serif'
            }}>
              <span style={{ fontWeight: '600', color: '#1A1A1A', display: 'block', marginBottom: '0.5rem' }}>
                Accesos Reales de Sistema:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div>
                  <strong>Gestor:</strong> <code>carlos.mamani</code> / <code>c.mamani</code>
                </div>
                <div>
                  <strong>Cliente:</strong> <code>juan.quispe</code> / <code>j.quispe</code>
                </div>
                <div>
                  <strong>Auditor:</strong> <code>huascar.zamorano</code> / <code>umsa2026</code>
                </div>
              </div>
            </div>

          </form>

        </div>

      </div>

      {/* Styled JSX for Responsive Grid */}
      <style>{`
        .login-input:focus {
          border-color: #D4AF37 !important;
        }

        .btn-login-submit:hover {
          background-color: #1A1A1A !important;
        }

        /* Responsive splits */
        .login-hero-col {
          width: 50%;
        }
        .login-form-col {
          width: 50%;
        }

        @media (max-width: 992px) {
          .login-hero-col {
            width: 60%;
            padding: 3rem !important;
          }
          .login-form-col {
            width: 40%;
            padding: 3rem 2rem !important;
          }
          .login-hero-col h1 {
            font-size: 2.8rem !important;
          }
        }

        @media (max-width: 768px) {
          .login-hero-col {
            display: none !important;
          }
          .login-form-col {
            width: 100%;
            padding: 5rem 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
