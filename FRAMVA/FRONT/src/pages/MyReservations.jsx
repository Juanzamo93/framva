import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useReservations } from '../context/ReservationContext';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { IMAGES } from '../config/images';

export default function MyReservations() {
  const { currentUser } = useAuth();
  const { reservations, products, updateReservationStatus, deleteReservation } = useReservations();

  // Estados para el Modal de Cancelación
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedResId, setSelectedResId] = useState(null);

  // Estados para el Modal de Confirmación
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedConfirmResId, setSelectedConfirmResId] = useState(null);

  // Filtrar reservas que pertenezcan al usuario logueado
  const userReservations = reservations.filter(
    res => res.userEmail === currentUser?.email
  );

  useEffect(() => {
    document.title = "Mis Reservas | FRAMVA";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Formateador de fecha amigable
  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('es-BO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Obtener categoría del producto
  const getProductCategory = (productId) => {
    const prod = products.find(p => p.id === Number(productId));
    return prod ? prod.category : 'Colección Premium';
  };

  // Click en botón Cancelar
  const handleCancelClick = (resId) => {
    setSelectedResId(resId);
    setShowCancelModal(true);
  };

  // Confirmar cancelación (elimina la reserva de la lista)
  const handleConfirmCancel = () => {
    if (selectedResId) {
      deleteReservation(selectedResId);
      setShowCancelModal(false);
      setSelectedResId(null);
    }
  };

  // Click en botón Confirmar
  const handleConfirmClick = (resId) => {
    setSelectedConfirmResId(resId);
    setShowConfirmModal(true);
  };

  // Ejecutar confirmación de la reserva
  const handleConfirmReservationSubmit = () => {
    if (selectedConfirmResId) {
      updateReservationStatus(selectedConfirmResId, 'Confirmada');
      setShowConfirmModal(false);
      setSelectedConfirmResId(null);
    }
  };

  // Obtener badge de estado tipo pill con estilo premium
  const getStatusBadge = (status) => {
    let bgColor = '';
    let textColor = '';
    
    switch (status) {
      case 'Pendiente':
        bgColor = 'rgba(212, 175, 55, 0.1)';
        textColor = '#D4AF37';
        break;
      case 'Confirmada':
        bgColor = 'rgba(46, 125, 50, 0.1)';
        textColor = '#2E7D32';
        break;
      case 'Entregada':
        bgColor = 'rgba(21, 101, 192, 0.1)';
        textColor = '#1565C0';
        break;
      case 'Cancelada':
        bgColor = 'rgba(198, 40, 40, 0.1)';
        textColor = '#C62828';
        break;
      default:
        bgColor = '#EAEAEA';
        textColor = '#1A1A1A';
    }

    return (
      <span style={{
        display: 'inline-block',
        padding: '0.45rem 1.25rem',
        borderRadius: '50px',
        backgroundColor: bgColor,
        color: textColor,
        fontSize: '0.75rem',
        fontWeight: '600',
        letterSpacing: '1px',
        textTransform: 'uppercase',
        fontFamily: 'Poppins, sans-serif'
      }}>
        {status}
      </span>
    );
  };

  return (
    <div style={{ backgroundColor: '#F8F7F4', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* 1. HERO SUPERIOR (300px, Overlay oscuro elegante, Imagen de fondo) */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '300px',
        overflow: 'hidden',
        backgroundColor: '#0F0E0D'
      }}>
        <img 
          src={IMAGES.HERO_MAIN} 
          alt="Mis Reservas Hero" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: 0.75 }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(26, 26, 26, 0.55)', // overlay oscuro elegante
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 2rem',
          zIndex: 2
        }}>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            color: '#FFFFFF',
            fontSize: '3.2rem',
            fontWeight: '400',
            letterSpacing: '8px',
            margin: '0 0 0.5rem 0',
            textTransform: 'uppercase'
          }}>
            MIS RESERVAS
          </h1>
          <p style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#D8CDBA',
            fontSize: '1.05rem',
            fontWeight: '300',
            letterSpacing: '0.5px',
            marginBottom: '1.25rem',
            maxWidth: '600px'
          }}>
            Consulta el estado de tus pedidos y reservas.
          </p>
          
          {/* Contador Dinámico de Reservas */}
          <span style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#D4AF37',
            fontSize: '0.8rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontWeight: '600',
            backgroundColor: 'rgba(212, 175, 55, 0.12)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            padding: '8px 22px',
            borderRadius: '50px'
          }}>
            Reservas activas: {userReservations.length}
          </span>
        </div>
      </div>

      {/* 2. RESERVAS ACTIVAS / CONTENIDO */}
      <section style={{ padding: '6rem 0', flexGrow: 1 }}>
        <div className="container">
          
          {userReservations.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              
              {/* Barra de acción superior */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', borderBottom: '1px solid rgba(197, 165, 114, 0.15)', paddingBottom: '1.5rem' }}>
                <Link 
                  to="/catalogo"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '0.8rem 2rem',
                    backgroundColor: 'transparent',
                    border: '1px solid #1A1A1A',
                    color: '#1A1A1A',
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  className="btn-continuar-comprando"
                >
                  Continuar Comprando
                </Link>
              </div>

              {/* Grilla de Tarjetas Premium */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '2.5rem'
              }} className="reservations-grid">
                {userReservations.map(res => (
                  <div key={res.id} style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(197, 165, 114, 0.2)',
                    borderRadius: '2px',
                    display: 'flex',
                    minHeight: '260px',
                    height: 'auto',
                    overflow: 'hidden',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.02)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                  }} className="reservation-premium-card">
                    
                    {/* Parte Izquierda: Imagen del producto grande que se estira */}
                    <div style={{ width: '40%', position: 'relative', overflow: 'hidden', minHeight: '100%' }}>
                      <img 
                        src={res.productImage} 
                        alt={res.productName} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                      />
                    </div>
 
                    {/* Parte Derecha: Contenido de la Tarjeta */}
                    <div style={{ width: '60%', padding: '1.75rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                      <div>
                        {/* Categoría y Código */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                          <span style={{
                            fontFamily: 'Poppins, sans-serif',
                            fontSize: '0.7rem',
                            fontWeight: '600',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            color: '#D4AF37'
                          }}>
                            {getProductCategory(res.productId)}
                          </span>
                          <span style={{
                            fontFamily: 'monospace',
                            fontSize: '0.75rem',
                            color: '#A29D95',
                            fontWeight: '600'
                          }}>
                            {res.id}
                          </span>
                        </div>
 
                        {/* Nombre del Producto */}
                        <h3 style={{
                          fontFamily: 'Playfair Display, serif',
                          fontSize: '1.4rem',
                          fontWeight: '400',
                          color: '#1A1A1A',
                          margin: '0 0 0.8rem 0',
                          lineHeight: '1.25'
                        }}>
                          {res.productName}
                        </h3>
 
                        {/* Talla y Cantidad */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem', gap: '1rem', flexWrap: 'wrap' }}>
                           <div style={{ display: 'flex', gap: '1.5rem' }}>
                             <div style={{ fontFamily: 'Poppins', fontSize: '0.8rem', color: '#6E6A64', fontWeight: '300' }}>
                               Talla: <span style={{ fontWeight: '500', color: '#1A1A1A' }}>{res.size}</span>
                             </div>
                             <div style={{ fontFamily: 'Poppins', fontSize: '0.8rem', color: '#6E6A64', fontWeight: '300' }}>
                               Cantidad: <span style={{ fontWeight: '500', color: '#1A1A1A' }}>{res.quantity}</span>
                             </div>
                           </div>
                           <Link 
                             to={`/producto/${res.productId}`}
                             style={{
                               fontFamily: 'Poppins, sans-serif',
                               fontSize: '0.75rem',
                               fontWeight: '600',
                               color: '#D4AF37',
                               textDecoration: 'none',
                               borderBottom: '1px solid #D4AF37',
                               paddingBottom: '2px',
                               letterSpacing: '0.5px',
                               transition: 'all 0.3s ease'
                             }}
                             className="link-ver-producto-txt"
                           >
                             Ver Producto
                           </Link>
                         </div>
 
                        {/* Fecha */}
                        <div style={{ fontFamily: 'Poppins', fontSize: '0.8rem', color: '#A29D95', fontWeight: '300' }}>
                          Reservado el {formatDate(res.date)}
                        </div>
                      </div>
 
                      {/* Fila Inferior: Estado y Botones de Acción */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(197, 165, 114, 0.1)', paddingTop: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                        <div>{getStatusBadge(res.status)}</div>
                        
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'nowrap' }}>
                          {res.status === 'Pendiente' && (
                            <>
                              <button
                                onClick={() => handleConfirmClick(res.id)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  padding: '0.6rem 1.1rem',
                                  backgroundColor: '#D4AF37',
                                  border: '1px solid #D4AF37',
                                  color: '#FFFFFF',
                                  fontFamily: 'Poppins, sans-serif',
                                  fontSize: '0.7rem',
                                  fontWeight: '600',
                                  letterSpacing: '1px',
                                  textTransform: 'uppercase',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  whiteSpace: 'nowrap'
                                }}
                                className="btn-confirmar-reserva-p"
                              >
                                CONFIRMAR
                              </button>
                              <button
                                onClick={() => handleCancelClick(res.id)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  padding: '0.6rem 1.1rem',
                                  backgroundColor: 'transparent',
                                  border: '1px solid #C62828',
                                  color: '#C62828',
                                  fontFamily: 'Poppins, sans-serif',
                                  fontSize: '0.7rem',
                                  fontWeight: '600',
                                  letterSpacing: '1px',
                                  textTransform: 'uppercase',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  whiteSpace: 'nowrap'
                                }}
                                className="btn-cancelar-reserva"
                              >
                                CANCELAR
                              </button>
                            </>
                          )}
                        </div>
                      </div>
 
                    </div>

                  </div>
                ))}
              </div>

              {/* Botón de continuación secundario en el fondo */}
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
                <Link 
                  to="/catalogo"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: '#D4AF37',
                    textDecoration: 'none',
                    borderBottom: '1px solid #D4AF37',
                    paddingBottom: '2px',
                    transition: 'all 0.3s ease'
                  }}
                  className="link-continuar-comprando"
                >
                  Continuar Comprando
                </Link>
              </div>

            </div>
          ) : (
            
            /* 5. ESTADO VACÍO */
            <div style={{
              textAlign: 'center',
              padding: '7rem 2rem',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(197, 165, 114, 0.2)',
              borderRadius: '2px',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              <div style={{
                backgroundColor: 'rgba(212, 175, 55, 0.08)',
                padding: '1.5rem',
                borderRadius: '50%',
                color: '#D4AF37',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.5rem'
              }}>
                <ShoppingBag size={42} strokeWidth={1.5} />
              </div>
              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2rem',
                fontWeight: '400',
                color: '#1A1A1A',
                margin: 0
              }}>
                No tienes reservas registradas
              </h3>
              <p style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.95rem',
                color: '#6E6A64',
                maxWidth: '400px',
                margin: '0 auto 0.5rem',
                lineHeight: '1.6',
                fontWeight: '300'
              }}>
                Explora nuestro catálogo y encuentra el calzado ideal.
              </p>
              <Link 
                to="/catalogo" 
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
                  transition: 'all 0.3s ease'
                }}
                className="btn-empty-catalog"
              >
                Explorar Catálogo
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* MODAL PREMIUM DE CONFIRMACIÓN DE CANCELACIÓN */}
      {showCancelModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(26, 26, 26, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '1rem'
        }}>
          <div style={{
            backgroundColor: '#F8F7F4',
            border: '1px solid #D4AF37',
            borderRadius: '2px',
            padding: '2.5rem 2rem',
            maxWidth: '450px',
            width: '100%',
            boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              color: '#1A1A1A',
              margin: '0 0 1rem 0',
              fontWeight: '400'
            }}>
              Cancelar Reserva
            </h3>
            <p style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.95rem',
              color: '#6E6A64',
              lineHeight: '1.6',
              margin: '0 0 2rem 0',
              fontWeight: '300'
            }}>
              ¿Deseas cancelar esta reserva? Esta acción eliminará de forma definitiva el registro de tu panel de reservas.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  setSelectedResId(null);
                }}
                style={{
                  padding: '0.8rem 2rem',
                  backgroundColor: 'transparent',
                  border: '1px solid #1A1A1A',
                  color: '#1A1A1A',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                className="btn-modal-back"
              >
                Volver
              </button>
              <button
                onClick={handleConfirmCancel}
                style={{
                  padding: '0.8rem 2rem',
                  backgroundColor: '#C62828',
                  border: '1px solid #C62828',
                  color: '#FFFFFF',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                className="btn-modal-confirm"
              >
                Confirmar Cancelación
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PREMIUM DE CONFIRMACIÓN DE RESERVA */}
      {showConfirmModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(26, 26, 26, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '1rem'
        }}>
          <div style={{
            backgroundColor: '#F8F7F4',
            border: '1px solid #D4AF37',
            borderRadius: '2px',
            padding: '2.5rem 2rem',
            maxWidth: '450px',
            width: '100%',
            boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              color: '#1A1A1A',
              margin: '0 0 1rem 0',
              fontWeight: '400'
            }}>
              Confirmar Reserva
            </h3>
            <p style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.95rem',
              color: '#6E6A64',
              lineHeight: '1.6',
              margin: '0 0 2rem 0',
              fontWeight: '300'
            }}>
              ¿Deseas confirmar esta reserva? El estado de tu pedido cambiará a Confirmada.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setSelectedConfirmResId(null);
                }}
                style={{
                  padding: '0.8rem 2rem',
                  backgroundColor: 'transparent',
                  border: '1px solid #1A1A1A',
                  color: '#1A1A1A',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                className="btn-modal-back"
              >
                Volver
              </button>
              <button
                onClick={handleConfirmReservationSubmit}
                style={{
                  padding: '0.8rem 2rem',
                  backgroundColor: '#D4AF37',
                  border: '1px solid #D4AF37',
                  color: '#FFFFFF',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                className="btn-modal-confirm-reservation"
              >
                Confirmar Reserva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Styled JSX for Premium Grid, card transitions, and responsive scaling */}
      <style>{`
        .reservation-premium-card:hover {
          border-color: #D4AF37 !important;
          transform: translateY(-5px);
          box-shadow: 0 12px 35px rgba(26,26,26,0.06) !important;
        }

        .btn-ver-producto:hover {
          background-color: #D4AF37 !important;
          border-color: #D4AF37 !important;
          color: #0F0E0D !important;
        }

        .link-ver-producto-txt:hover {
          color: #1A1A1A !important;
          border-color: #1A1A1A !important;
        }

        .btn-cancelar-reserva:hover {
          background-color: #C62828 !important;
          color: #FFFFFF !important;
        }

        .btn-confirmar-reserva-p:hover {
          background-color: #1A1A1A !important;
          border-color: #1A1A1A !important;
          color: #D4AF37 !important;
        }

        .btn-modal-confirm-reservation:hover {
          background-color: #1A1A1A !important;
          border-color: #1A1A1A !important;
          color: #D4AF37 !important;
        }

        .btn-modal-back:hover {
          background-color: #1A1A1A !important;
          color: #FFFFFF !important;
        }

        .btn-modal-confirm:hover {
          background-color: #A91E1E !important;
          border-color: #A91E1E !important;
        }

        .btn-continuar-comprando:hover {
          background-color: #1A1A1A !important;
          color: #FFFFFF !important;
          transform: translateY(-2px);
        }

        .btn-empty-catalog:hover {
          background-color: #D4AF37 !important;
          border-color: #D4AF37 !important;
          color: #0F0E0D !important;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
        }

        .link-continuar-comprando:hover {
          color: #1A1A1A !important;
          border-color: #1A1A1A !important;
        }

        @media (max-width: 992px) {
          .reservations-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }

        @media (max-width: 576px) {
          .reservation-premium-card {
            flex-direction: column !important;
            height: auto !important;
          }
          .reservation-premium-card > div:first-child {
            width: 100% !important;
            height: 200px !important;
          }
          .reservation-premium-card > div:last-child {
            width: 100% !important;
            padding: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
