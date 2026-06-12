import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../config/images';

export default function Historia() {
  // Scroll to top when entering the history page
  useEffect(() => {
    document.title = "Nuestra Historia | FRAMVA";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: '#F8F7F4', minHeight: '100vh', paddingBottom: '6rem' }}>
      
      {/* SECCIÓN 1: BANNER SUPERIOR (HERO INSTITUCIONAL) */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '500px',
        overflow: 'hidden',
        marginBottom: '6rem'
      }}>
        <img 
          src={IMAGES.HISTORY_HERO} 
          alt="Historia de FRAMVA" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(15, 14, 13, 0.5) 0%, rgba(15, 14, 13, 0.85) 100%)',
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
            fontSize: '4rem',
            fontWeight: '400',
            letterSpacing: '8px',
            margin: '0 0 0.5rem 0',
            lineHeight: 1
          }}>
            FRAMVA
          </h1>
          <span style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#D4AF37',
            fontSize: '0.95rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontWeight: '500',
            marginBottom: '1rem',
            display: 'block'
          }}>
            Calzados Don Francisco
          </span>
          {/* Ornament of Golden Diamonds */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
            <div style={{ height: '1px', width: '30px', backgroundColor: '#D4AF37', opacity: 0.7 }}></div>
            <div style={{ width: '5px', height: '5px', backgroundColor: '#D4AF37', transform: 'rotate(45deg)' }}></div>
            <div style={{ height: '1px', width: '30px', backgroundColor: '#D4AF37', opacity: 0.7 }}></div>
          </div>
          <p style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#F8F7F4',
            fontSize: '1.25rem',
            fontWeight: '300',
            letterSpacing: '1px',
            marginBottom: '2rem',
            maxWidth: '600px'
          }}>
            Más de 40 años de tradición artesanal.
          </p>
          <Link 
            to="/catalogo"
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #FFFFFF',
              color: '#FFFFFF',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.8rem',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              padding: '14px 40px',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            className="btn-history-catalog"
          >
            Ver Catálogo
          </Link>
        </div>
      </div>

      {/* SECCIÓN 2: NUESTRA HISTORIA */}
      <div className="container" style={{ marginBottom: '6rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '40% 60%',
          gap: '5rem',
          alignItems: 'center'
        }} className="history-layout-grid">
          
          {/* Izquierda: Imagen institucional con marco offset */}
          <div style={{ position: 'relative', width: '100%', height: '520px' }} className="history-image-wrapper">
            {/* Marco decorativo dorado offset */}
            <div style={{
              position: 'absolute',
              top: '15px',
              left: '-15px',
              right: '15px',
              bottom: '-15px',
              border: '1px solid #D4AF37',
              zIndex: 1,
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              borderRadius: '2px',
              border: '1px solid rgba(197, 165, 114, 0.2)',
              backgroundColor: '#FFFFFF',
              zIndex: 2
            }}>
              <img 
                src={IMAGES.HISTORY_COMPANY} 
                alt="Don Francisco Mamani Valero - FRAMVA" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

          {/* Derecha: Contenido textual */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <span style={{
              color: '#D4AF37',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Nuestra Historia
            </span>
            <h2 style={{
              fontSize: '2.5rem',
              fontFamily: 'Playfair Display, serif',
              fontWeight: '400',
              color: '#1A1A1A',
              margin: '0 0 0.5rem 0'
            }}>
              Tradición familiar en cuero
            </h2>
            
            <div style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.95rem',
              color: '#2F2F2F',
              lineHeight: '1.8',
              fontWeight: '300',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <p>
                FRAMVA – Calzados Don Francisco nace de la visión emprendedora de Don Francisco Mamani Valero, quien desde hace más de cuarenta años ha dedicado su vida a la fabricación artesanal de calzados de cuero.
              </p>
              <p>
                Lo que comenzó como una actividad familiar impulsada por el esfuerzo y la dedicación, fue creciendo gracias a la confianza de sus clientes y a la constante búsqueda de calidad en cada producto elaborado.
              </p>
              <p>
                En sus primeros años, la empresa se especializó en la fabricación de calzados franciscanos y zapatos cerrados para varón. Con el paso del tiempo, la experiencia adquirida permitió ampliar la producción hacia nuevos diseños y modelos orientados al mercado femenino.
              </p>
              <p>
                Actualmente, FRAMVA se ha consolidado como una microempresa dedicada a la elaboración de calzados de cuero para la mujer boliviana, ofreciendo modelos cerrados, botines y diseños calados elaborados con materiales seleccionados que garantizan comodidad, resistencia y elegancia.
              </p>
              <p>
                Uno de los pilares fundamentales de la empresa es el reconocimiento y valoración de la mujer de pollera, para quien se desarrollan modelos que respetan su identidad cultural sin dejar de lado la calidad y el diseño contemporáneo.
              </p>
              <p>
                Cada par de zapatos refleja años de experiencia, trabajo artesanal y compromiso con la producción nacional, manteniendo viva una tradición que ha pasado de generación en generación.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* SECCIÓN 3: LÍNEA DE TIEMPO */}
      <div style={{ backgroundColor: '#FFFFFF', padding: '5rem 0', marginBottom: '6rem', borderTop: '1px solid rgba(197, 165, 114, 0.1)', borderBottom: '1px solid rgba(197, 165, 114, 0.1)' }} className="timeline-section-wrapper">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              color: '#D4AF37',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Trayectoria
            </span>
            <h3 style={{
              fontSize: '2.2rem',
              fontFamily: 'Playfair Display, serif',
              fontWeight: '400',
              color: '#1A1A1A',
              marginTop: '0.5rem'
            }}>
              Nuestra Línea de Tiempo
            </h3>
          </div>

          <div style={{
            display: 'flex',
            gap: '1.5rem',
            overflowX: 'auto',
            paddingBottom: '1.5rem',
            scrollSnapType: 'x mandatory'
          }} className="timeline-horizontal-scroll">
            
            {/* Tarjeta Visual Decorativa con HISTORY_TIMELINE */}
            <div style={{
              flex: '0 0 280px',
              height: '200px',
              position: 'relative',
              borderRadius: '2px',
              overflow: 'hidden',
              scrollSnapAlign: 'start',
              border: '1px solid rgba(197, 165, 114, 0.25)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
            }} className="timeline-img-card">
              <img 
                src={IMAGES.HISTORY_TIMELINE} 
                alt="Trayectoria de FRAMVA" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'linear-gradient(to top, rgba(15,14,13,0.9) 0%, rgba(15,14,13,0.3) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1.5rem',
                zIndex: 2
              }}>
                <span style={{
                  fontFamily: 'Poppins',
                  color: '#D4AF37',
                  fontSize: '0.7rem',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  fontWeight: '600',
                  marginBottom: '0.25rem'
                }}>Hecho a mano</span>
                <h4 style={{
                  fontFamily: 'Playfair Display, serif',
                  color: '#FFFFFF',
                  fontSize: '1.2rem',
                  margin: 0,
                  fontWeight: '400',
                  letterSpacing: '0.5px'
                }}>Tradición viva</h4>
              </div>
            </div>

            {/* 1984 */}
            <div style={{
              flex: '0 0 280px',
              backgroundColor: '#F8F7F4',
              border: '1px solid #EAEAEA',
              padding: '2.5rem 1.75rem',
              borderRadius: '2px',
              scrollSnapAlign: 'start',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }} className="timeline-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D4AF37' }} />
                <span style={{ fontFamily: 'Poppins', fontSize: '1.8rem', fontWeight: '700', color: '#D4AF37', lineHeight: 1 }}>
                  1984
                </span>
              </div>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                Fundación de Calzados Don Francisco.
              </p>
            </div>

            {/* 1995 */}
            <div style={{
              flex: '0 0 280px',
              backgroundColor: '#F8F7F4',
              border: '1px solid #EAEAEA',
              padding: '2.5rem 1.75rem',
              borderRadius: '2px',
              scrollSnapAlign: 'start',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }} className="timeline-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D4AF37' }} />
                <span style={{ fontFamily: 'Poppins', fontSize: '1.8rem', fontWeight: '700', color: '#D4AF37', lineHeight: 1 }}>
                  1995
                </span>
              </div>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                Ampliación de modelos y materiales.
              </p>
            </div>

            {/* 2005 */}
            <div style={{
              flex: '0 0 280px',
              backgroundColor: '#F8F7F4',
              border: '1px solid #EAEAEA',
              padding: '2.5rem 1.75rem',
              borderRadius: '2px',
              scrollSnapAlign: 'start',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }} className="timeline-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D4AF37' }} />
                <span style={{ fontFamily: 'Poppins', fontSize: '1.8rem', fontWeight: '700', color: '#D4AF37', lineHeight: 1 }}>
                  2005
                </span>
              </div>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                Especialización en calzado femenino de cuero.
              </p>
            </div>

            {/* 2015 */}
            <div style={{
              flex: '0 0 280px',
              backgroundColor: '#F8F7F4',
              border: '1px solid #EAEAEA',
              padding: '2.5rem 1.75rem',
              borderRadius: '2px',
              scrollSnapAlign: 'start',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }} className="timeline-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D4AF37' }} />
                <span style={{ fontFamily: 'Poppins', fontSize: '1.8rem', fontWeight: '700', color: '#D4AF37', lineHeight: 1 }}>
                  2015
                </span>
              </div>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                Consolidación de la línea para la mujer boliviana.
              </p>
            </div>

            {/* Actualidad */}
            <div style={{
              flex: '0 0 280px',
              backgroundColor: '#F8F7F4',
              border: '1px solid #EAEAEA',
              padding: '2.5rem 1.75rem',
              borderRadius: '2px',
              scrollSnapAlign: 'start',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }} className="timeline-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D4AF37' }} />
                <span style={{ fontFamily: 'Poppins', fontSize: '1.8rem', fontWeight: '700', color: '#D4AF37', lineHeight: 1 }}>
                  Actualidad
                </span>
              </div>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                FRAMVA continúa preservando la tradición artesanal e innovando en diseño.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* SECCIÓN 4: MISIÓN Y VISIÓN */}
      <div className="container" style={{ marginBottom: '6rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2.5rem'
        }} className="mission-vision-grid">
          
          {/* MISIÓN */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #EAEAEA',
            padding: '3.5rem 3rem',
            borderRadius: '2px',
            borderTop: '3px solid #D4AF37',
            boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
          }} className="premium-card">
            <h4 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              color: '#1A1A1A',
              fontWeight: '400',
              marginBottom: '1.5rem'
            }}>
              Misión
            </h4>
            <p style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '1rem',
              color: '#2F2F2F',
              lineHeight: '1.8',
              fontWeight: '300',
              margin: 0
            }}>
              Ofrecer calzados de cuero de alta calidad para la mujer boliviana, combinando tradición artesanal, comodidad, elegancia e innovación mediante procesos responsables y materiales seleccionados.
            </p>
          </div>

          {/* VISIÓN */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #EAEAEA',
            padding: '3.5rem 3rem',
            borderRadius: '2px',
            borderTop: '3px solid #D4AF37',
            boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
          }} className="premium-card">
            <h4 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              color: '#1A1A1A',
              fontWeight: '400',
              marginBottom: '1.5rem'
            }}>
              Visión
            </h4>
            <p style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '1rem',
              color: '#2F2F2F',
              lineHeight: '1.8',
              fontWeight: '300',
              margin: 0
            }}>
              Consolidarse como una empresa referente en la fabricación de calzados de cuero en Bolivia, reconocida por su calidad, innovación y compromiso con la identidad cultural de sus clientes.
            </p>
          </div>

        </div>
      </div>

      {/* SECCIÓN 5: VALORES */}
      <div style={{ backgroundColor: '#FFFFFF', padding: '6rem 0', marginBottom: '6rem', borderTop: '1px solid rgba(197, 165, 114, 0.1)', borderBottom: '1px solid rgba(197, 165, 114, 0.1)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <span style={{
              color: '#D4AF37',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Pilares
            </span>
            <h3 style={{
              fontSize: '2.2rem',
              fontFamily: 'Playfair Display, serif',
              fontWeight: '400',
              color: '#1A1A1A',
              marginTop: '0.5rem'
            }}>
              Nuestros Valores
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '32% 68%',
            gap: '2.5rem',
            alignItems: 'stretch'
          }} className="values-main-layout">
            
            {/* Columna Izquierda: Imagen de marca */}
            <div style={{
              position: 'relative',
              borderRadius: '2px',
              overflow: 'hidden',
              border: '1px solid rgba(197, 165, 114, 0.25)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.05)',
              minHeight: '350px'
            }} className="values-image-card">
              <img 
                src={IMAGES.HISTORY_VALUES} 
                alt="Valores FRAMVA" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'linear-gradient(to top, rgba(26,26,26,0.9) 0%, rgba(26,26,26,0.2) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '2.5rem 2rem'
              }}>
                <span style={{
                  fontFamily: 'Poppins',
                  color: '#D4AF37',
                  fontSize: '0.75rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  fontWeight: '600',
                  marginBottom: '0.5rem'
                }}>
                  Pasión Artesanal
                </span>
                <h4 style={{
                  fontFamily: 'Playfair Display, serif',
                  color: '#FFFFFF',
                  fontSize: '1.8rem',
                  margin: 0,
                  fontWeight: '400',
                  lineHeight: '1.2'
                }}>
                  Calidad que Perdura
                </h4>
              </div>
            </div>

            {/* Columna Derecha: Grilla de Valores (2 columnas) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem'
            }} className="values-grid">
              
              {/* Tradición */}
              <div style={{ backgroundColor: '#F8F7F4', border: '1px solid #EAEAEA', padding: '2.5rem 2rem', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="value-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#1a1a1a', fontWeight: '400', margin: 0 }}>
                    Tradición
                  </h4>
                  <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', fontWeight: '600', color: '#D4AF37', opacity: 0.6 }}>01</span>
                </div>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                  Más de cuatro décadas de experiencia artesanal.
                </p>
              </div>

              {/* Calidad */}
              <div style={{ backgroundColor: '#F8F7F4', border: '1px solid #EAEAEA', padding: '2.5rem 2rem', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="value-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#1a1a1a', fontWeight: '400', margin: 0 }}>
                    Calidad
                  </h4>
                  <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', fontWeight: '600', color: '#D4AF37', opacity: 0.6 }}>02</span>
                </div>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                  Materiales seleccionados y acabados duraderos.
                </p>
              </div>

              {/* Compromiso */}
              <div style={{ backgroundColor: '#F8F7F4', border: '1px solid #EAEAEA', padding: '2.5rem 2rem', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="value-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#1a1a1a', fontWeight: '400', margin: 0 }}>
                    Compromiso
                  </h4>
                  <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', fontWeight: '600', color: '#D4AF37', opacity: 0.6 }}>03</span>
                </div>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                  Responsabilidad y dedicación en cada producto.
                </p>
              </div>

              {/* Innovación */}
              <div style={{ backgroundColor: '#F8F7F4', border: '1px solid #EAEAEA', padding: '2.5rem 2rem', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="value-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#1a1a1a', fontWeight: '400', margin: 0 }}>
                    Innovación
                  </h4>
                  <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', fontWeight: '600', color: '#D4AF37', opacity: 0.6 }}>04</span>
                </div>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                  Diseños modernos sin perder la esencia artesanal.
                </p>
              </div>

              {/* Identidad Boliviana */}
              <div style={{ backgroundColor: '#F8F7F4', border: '1px solid #EAEAEA', padding: '2.5rem 2rem', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="value-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#1a1a1a', fontWeight: '400', margin: 0 }}>
                    Identidad Boliviana
                  </h4>
                  <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', fontWeight: '600', color: '#D4AF37', opacity: 0.6 }}>05</span>
                </div>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                  Respeto y valorización de nuestras raíces culturales.
                </p>
              </div>

              {/* Confianza */}
              <div style={{ backgroundColor: '#F8F7F4', border: '1px solid #EAEAEA', padding: '2.5rem 2rem', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="value-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#1a1a1a', fontWeight: '400', margin: 0 }}>
                    Confianza
                  </h4>
                  <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', fontWeight: '600', color: '#D4AF37', opacity: 0.6 }}>06</span>
                </div>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#2F2F2F', lineHeight: '1.6', margin: 0, fontWeight: 300 }}>
                  Relaciones duraderas basadas en calidad y cumplimiento.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN 6: CIERRE INSTITUCIONAL */}
      <div className="container">
        <div style={{
          backgroundColor: '#1A1A1A',
          color: '#FFFFFF',
          padding: '5rem 4rem',
          borderRadius: '2px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }} className="closure-highlight">
          {/* Borde sutil superior en oro */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', backgroundColor: '#D4AF37' }} />
          
          <div style={{ maxWidth: '750px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <span style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '5rem',
              color: '#D4AF37',
              lineHeight: 1,
              opacity: 0.3,
              display: 'block',
              marginBottom: '-2rem'
            }}>"</span>
            <p style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.8rem',
              lineHeight: '1.6',
              color: '#D8CDBA',
              fontWeight: '400',
              margin: 0
            }}>
              Cada par de zapatos FRAMVA representa la unión entre tradición, calidad y pasión por el trabajo artesanal boliviano.
            </p>
            <p style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '1rem',
              lineHeight: '1.8',
              color: '#A29D95',
              fontWeight: '300',
              margin: 0
            }}>
              Durante más de cuatro décadas hemos acompañado a generaciones de clientes ofreciendo productos elaborados con dedicación y orgullo nacional.
            </p>
          </div>
        </div>
      </div>

      {/* Styled JSX for History Section Interactions and Layout */}
      <style>{`
        .btn-history-catalog:hover {
          background-color: #D4AF37 !important;
          border-color: #D4AF37 !important;
          color: #0F0E0D !important;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
        }

        .timeline-card {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .timeline-card:hover {
          border-color: #D4AF37 !important;
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(26,26,26,0.05);
        }

        .timeline-img-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .timeline-img-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(26,26,26,0.15) !important;
        }

        .value-card {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .value-card:hover {
          border-color: #D4AF37 !important;
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(26,26,26,0.05);
        }

        .premium-card {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .premium-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(26,26,26,0.06) !important;
          border-top-color: #1A1A1A !important;
        }

        .history-image-wrapper {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .history-image-wrapper:hover {
          transform: translate(3px, -3px);
        }

        /* Timeline Horizontal Scroll styling */
        .timeline-horizontal-scroll::-webkit-scrollbar {
          height: 6px;
        }
        .timeline-horizontal-scroll::-webkit-scrollbar-track {
          background: #F1F1F1;
          border-radius: 3px;
        }
        .timeline-horizontal-scroll::-webkit-scrollbar-thumb {
          background: #D8CDBA;
          border-radius: 3px;
        }
        .timeline-horizontal-scroll::-webkit-scrollbar-thumb:hover {
          background: #D4AF37;
        }

        @media (max-width: 992px) {
          .history-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .history-layout-grid .history-image-wrapper {
            height: 380px !important;
          }
          .values-main-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .values-image-card {
            height: 300px !important;
            min-height: auto !important;
          }
          .values-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 768px) {
          .mission-vision-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
