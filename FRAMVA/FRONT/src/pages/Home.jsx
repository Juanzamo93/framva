import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReservations } from '../context/ReservationContext';
import { ChevronRight, Heart, Award, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { IMAGES } from '../config/images';

export default function Home() {
  const { products } = useReservations();
  const navigate = useNavigate();

  // Filtrar los primeros 4 productos destacados para las tarjetas
  const featuredProducts = products.slice(0, 4);

  useEffect(() => {
    document.title = "FRAMVA - Calzados Don Francisco";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCategoryClick = (categoryName) => {
    navigate('/catalogo', { state: { filterCategory: categoryName } });
  };

  return (
    <div style={{ backgroundColor: 'var(--background)' }}>
      
      {/* 1. HERO PRINCIPAL */}
      <section style={{
        backgroundColor: '#0F0E0D', // Solid black matching navbar
        color: 'var(--white)',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        padding: '4rem 0',
        borderBottom: '2px solid var(--accent)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40% 60%',
            alignItems: 'center',
            gap: '4rem'
          }} className="hero-grid">
            
            {/* HERO COLUMNA IZQUIERDA: CONTENIDO TEXTO */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'flex-start' }}>
              
              <h1 style={{
                fontFamily: 'var(--font-title)',
                color: 'var(--white)',
                fontSize: '5rem', // Grand brand font size
                fontWeight: '400',
                letterSpacing: '3px',
                lineHeight: 1
              }}>
                FRAMVA
              </h1>

              {/* ORNAMENTO DE DIAMANTE DORADO (DEL MODELO DE REFERENCIA) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '5px 0' }}>
                <div style={{ height: '1px', width: '40px', backgroundColor: 'var(--accent)' }}></div>
                <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', transform: 'rotate(45deg)' }}></div>
                <div style={{ height: '1px', width: '40px', backgroundColor: 'var(--accent)' }}></div>
              </div>

              <p style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--primary)',
                fontSize: '1.8rem',
                fontWeight: '300',
                lineHeight: '1.3'
              }}>
                Tradición y elegancia en calzados de cuero para la <span style={{ color: 'var(--accent)', fontWeight: '400' }}>mujer boliviana.</span>
              </p>

              <p style={{
                color: '#A29D95', // Muted linen gray from navbar
                fontSize: '0.9rem',
                lineHeight: '1.6',
                fontWeight: '300'
              }}>
                Más de 40 años elaborando modelos que combinan identidad, comodidad y calidad artesanal.
              </p>

              <Link to="/catalogo" className="btn btn-gold" style={{ 
                marginTop: '1.5rem', 
                padding: '0.9rem 2.2rem',
                fontSize: '0.85rem',
                fontWeight: '600',
                letterSpacing: '1px',
                borderRadius: '0px'
              }}>
                Ver Catálogo <ChevronRight size={16} />
              </Link>

            </div>

            {/* HERO COLUMNA DERECHA: FOTOGRAFÍA REAL DE CALZADO FEMENINO DE CUERO */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
              <div style={{
                width: '100%',
                maxWidth: '620px',
                height: '420px',
                border: '1px solid rgba(197, 165, 114, 0.4)',
                borderRadius: 'var(--radius-sm)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                position: 'relative',
                overflow: 'hidden'
              }} className="hero-product-container">
                <img 
                  src={IMAGES.HERO_MAIN} 
                  alt="Calzado FRAMVA de Cuero" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SECCIÓN: CATEGORÍAS */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{
              color: 'var(--accent)',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Categorías
            </span>
            <h2 style={{
              fontSize: '2.5rem',
              fontFamily: 'var(--font-title)',
              fontWeight: '700',
              marginTop: '0.5rem'
            }}>
              Nuestras Líneas de Calzado
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem'
          }} className="categories-card-grid">
            
            {/* CATEGORY 1: CHOLITA */}
            <div 
              onClick={() => handleCategoryClick('Zapatos de Cholita')}
              className="model-category-card"
              style={{ padding: '1.5rem 1rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '0.25rem' }}>
                <div className="model-cat-icon">C</div>
              </div>
              <div style={{ width: '100%', height: '110px', overflow: 'hidden', borderRadius: '2px', marginBottom: '0.5rem' }}>
                <img src={IMAGES.CATEGORY_CHOLITA} alt="Zapatos de Cholita" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="model-cat-title">Zapatos de Cholita</span>
              <span className="model-cat-link">Ver modelos &gt;</span>
            </div>

            {/* CATEGORY 2: BOTINES */}
            <div 
              onClick={() => handleCategoryClick('Botines')}
              className="model-category-card"
              style={{ padding: '1.5rem 1rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '0.25rem' }}>
                <div className="model-cat-icon">B</div>
              </div>
              <div style={{ width: '100%', height: '110px', overflow: 'hidden', borderRadius: '2px', marginBottom: '0.5rem' }}>
                <img src={IMAGES.CATEGORY_BOTINES} alt="Botines" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="model-cat-title">Botines</span>
              <span className="model-cat-link">Ver modelos &gt;</span>
            </div>

            {/* CATEGORY 3: CALADOS */}
            <div 
              onClick={() => handleCategoryClick('Calados')}
              className="model-category-card"
              style={{ padding: '1.5rem 1rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '0.25rem' }}>
                <div className="model-cat-icon">CA</div>
              </div>
              <div style={{ width: '100%', height: '110px', overflow: 'hidden', borderRadius: '2px', marginBottom: '0.5rem' }}>
                <img src={IMAGES.CATEGORY_CALADOS} alt="Zapatos Calados" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="model-cat-title">Calados</span>
              <span className="model-cat-link">Ver modelos &gt;</span>
            </div>

            {/* CATEGORY 4: TRADICIONAL */}
            <div 
              onClick={() => handleCategoryClick('Tradicionales')}
              className="model-category-card"
              style={{ padding: '1.5rem 1rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '0.25rem' }}>
                <div className="model-cat-icon">T</div>
              </div>
              <div style={{ width: '100%', height: '110px', overflow: 'hidden', borderRadius: '2px', marginBottom: '0.5rem' }}>
                <img src={IMAGES.CATEGORY_TRADICIONAL} alt="Modelos Tradicionales" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="model-cat-title">Tradicionales</span>
              <span className="model-cat-link">Ver modelos &gt;</span>
            </div>

          </div>
        </div>
      </section>

      
      {/* 3. SECCIÓN: PRODUCTOS DESTACADOS & VALORES DE MARCA */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div style={{ marginBottom: '3.5rem' }}>
            <span style={{
              color: 'var(--accent)',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Nuestra Colección
            </span>
            <h2 style={{
              fontSize: '2.5rem',
              fontFamily: 'var(--font-title)',
              fontWeight: '700',
              marginTop: '0.5rem'
            }}>
              Productos Destacados
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '76% 24%',
            gap: '3rem',
            alignItems: 'start'
          }} className="featured-items-grid">
            
            {/* COLUMNA IZQUIERDA (76%): TARJETAS DE PRODUCTO */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1rem'
            }} className="featured-cards-grid">
              
              {featuredProducts.map(prod => (
                <div key={prod.id} style={{
                  backgroundColor: '#FAF7F0', // Soft beige/linen card background from reference
                  border: '1px solid rgba(197, 165, 114, 0.2)',
                  borderRadius: '2px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                  position: 'relative',
                  cursor: 'pointer'
                }} 
                onClick={() => navigate(`/producto/${prod.id}`)}
                className="featured-shoe-card"
                >
                  {/* Corazón arriba a la derecha */}
                  <div style={{ position: 'absolute', top: '10px', right: '10px', color: 'var(--accent)' }}>
                    <Heart size={16} />
                  </div>

                  {/* Foto Real del calzado destacado */}
                  <div style={{ height: '140px', width: '100%', overflow: 'hidden', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }} 
                    />
                  </div>

                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    color: 'var(--dark)',
                    textAlign: 'center',
                    fontFamily: 'var(--font-body)',
                    minHeight: '2.5rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    {prod.name}
                  </span>

                  {/* Fila inferior: Precio y bolsa dorada */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    alignItems: 'center',
                    marginTop: 'auto',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid rgba(197,165,114,0.15)'
                  }}>
                    <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text)' }}>
                      Bs. {prod.price}
                    </span>
                    <div style={{
                      backgroundColor: 'var(--accent)',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--dark)'
                    }}>
                      <ChevronRight size={16} />
                    </div>
                  </div>

                </div>
              ))}

            </div>

            {/* COLUMNA DERECHA (24%): KEY BENEFITS BADGES */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              backgroundColor: '#FAF7F0',
              border: '1px solid rgba(197, 165, 114, 0.2)',
              padding: '2rem 1.5rem',
              borderRadius: '2px'
            }} className="benefits-sidebar">
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}>
                  <Award size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.25rem' }}>Cuero 100% Natural</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Materiales seleccionados de la más alta calidad.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}>
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.25rem' }}>Hecho a Mano</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Cada par es elaborado con dedicación por manos expertas.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}>
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.25rem' }}>Garantía de Calidad</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Comprometidos con tu satisfacción y confianza.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Styled JSX specifically matching reference image aesthetics */}
      <style>{`
        .model-category-card {
          background-color: #F4EFEB; /* Soft warm pink-gray cream background */
          border: 1px solid rgba(197, 165, 114, 0.1);
          border-radius: 2px;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem 1rem;
          cursor: pointer;
          gap: 1.25rem;
          transition: var(--transition);
        }
        .model-category-card:hover {
          background-color: var(--white);
          border-color: var(--accent);
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }
        .model-cat-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 1px solid rgba(197,165,114,0.4);
          display: flex;
          align-items: center;
          justifyContent: center;
          font-size: 0.6rem;
          font-weight: 600;
          color: var(--accent);
        }
        .model-cat-title {
          font-family: var(--font-title);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--dark);
          text-align: center;
        }
        .model-cat-link {
          font-size: 0.75rem;
          color: var(--accent);
          font-weight: 500;
        }
        
        .featured-shoe-card:hover {
          background-color: var(--white) !important;
          border-color: var(--accent) !important;
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }
        
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid div {
            align-items: center !important;
          }
          .history-categories-grid {
            grid-template-columns: 1fr !important;
          }
          .categories-card-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .featured-items-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .categories-card-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
