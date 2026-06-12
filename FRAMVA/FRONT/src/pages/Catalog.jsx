import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReservations } from '../context/ReservationContext';
import { IMAGES } from '../config/images';

export default function Catalog() {
  const { products } = useReservations();
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const catalogRef = useRef(null);

  useEffect(() => {
    document.title = "Catálogo | FRAMVA";
  }, []);

  const categories = [
    'Todos',
    'Zapatos de Cholita',
    'Botines',
    'Calados',
    'Tradicionales'
  ];

  // Si navegamos desde la pantalla de Inicio haciendo click en una categoría
  useEffect(() => {
    if (location.state && location.state.filterCategory) {
      setSelectedCategory(location.state.filterCategory);
      // Limpiar el estado de navegación para evitar fijar el filtro
      window.history.replaceState({}, document.title);
      // Esperar un momento a que monte y hacer scroll
      setTimeout(() => {
        catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  // Filtrado de productos
  const filteredProducts = products.filter(product => {
    return selectedCategory === 'Todos' || product.category === selectedCategory;
  });

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      
      {/* 1. SECCIÓN HERO (Banner horizontal grande) */}
      <section style={{
        position: 'relative',
        width: '100%',
        height: '600px',
        overflow: 'hidden'
      }}>
        {/* Imagen ocupando todo el ancho */}
        <img 
          src={IMAGES.CATALOG_HERO} 
          alt="Colección de Calzados de Cuero FRAMVA" 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }}
        />
        {/* Overlay translúcido y oscuro para legibilidad */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(26, 26, 26, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 2rem',
          zIndex: 2
        }}>
          <span style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#D8CDBA',
            fontSize: '0.85rem',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            fontWeight: '600',
            marginBottom: '1rem'
          }}>
            Calzados Don Francisco
          </span>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            color: '#FFFFFF',
            fontSize: '4.5rem',
            fontWeight: '400',
            letterSpacing: '6px',
            lineHeight: '1.2',
            margin: '0 0 1.5rem 0'
          }} className="hero-catalog-title">
            FRAMVA
          </h1>
          <p style={{
            fontFamily: 'Poppins, sans-serif',
            color: '#FFFFFF',
            fontSize: '1.1rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontWeight: '300',
            maxWidth: '600px',
            lineHeight: '1.6',
            marginBottom: '2.5rem'
          }} className="hero-catalog-subtitle">
            CALZADOS DE CUERO PARA LA MUJER BOLIVIANA
          </p>
          <button 
            onClick={handleScrollToCatalog}
            className="btn-ver-catalogo"
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #FFFFFF',
              color: '#FFFFFF',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '0.85rem',
              fontWeight: '500',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              padding: '12px 38px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Ver Catálogo
          </button>
        </div>
      </section>

      {/* 2. SECCIÓN PRESENTACIÓN (Dos columnas) */}
      <section style={{
        padding: '7rem 0',
        backgroundColor: '#FFFFFF'
      }}>
        <div className="container presentation-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'center'
        }}>
          
          {/* Columna Izquierda: Título Grande */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '3.2rem',
              color: '#1A1A1A',
              fontWeight: '400',
              lineHeight: '1.2',
              margin: 0
            }} className="presentation-title">
              Calzado artesanal<br />
              para la mujer<br />
              boliviana
            </h2>
          </div>

          {/* Columna Derecha: Texto Descriptivo */}
          <div>
            <p style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '1.1rem',
              color: '#2F2F2F',
              lineHeight: '1.9',
              fontWeight: '300',
              margin: 0
            }}>
              "Desde hace más de 40 años fabricamos calzado de cuero de alta calidad para la mujer boliviana, combinando tradición, diseño y comodidad."
            </p>
          </div>

        </div>
      </section>

      {/* ANCLA DEL CATÁLOGO */}
      <div ref={catalogRef} style={{ height: '20px' }} />

      {/* 3. SECCIÓN CATEGORÍAS */}
      <section style={{ paddingBottom: '2rem', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            flexWrap: 'wrap',
            borderBottom: '1px solid #EAEAEA',
            paddingBottom: '1.5rem',
            marginBottom: '4rem'
          }} className="categories-list">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.95rem',
                  fontWeight: selectedCategory === cat ? '600' : '400',
                  color: selectedCategory === cat ? '#D4AF37' : '#2F2F2F',
                  letterSpacing: '1px',
                  cursor: 'pointer',
                  padding: '0.5rem 0',
                  position: 'relative',
                  transition: 'all 0.3s ease'
                }}
                className="category-text-btn"
              >
                {cat}
                {selectedCategory === cat && (
                  <span style={{
                    position: 'absolute',
                    bottom: '-1.5rem',
                    left: 0,
                    width: '100%',
                    height: '2px',
                    backgroundColor: '#D4AF37'
                  }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GRID DE PRODUCTOS (4 Columnas) */}
      <section style={{ paddingBottom: '8rem', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          {filteredProducts.length > 0 ? (
            <div className="catalog-product-grid">
              {filteredProducts.map(product => (
                <div 
                  key={product.id}
                  onClick={() => navigate(`/producto/${product.id}`)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem',
                    cursor: 'pointer'
                  }}
                  className="catalog-product-card"
                >
                  {/* Contenedor de Imagen */}
                  <div style={{
                    width: '100%',
                    height: '380px',
                    overflow: 'hidden',
                    backgroundColor: '#F8F7F4',
                    border: '1px solid rgba(0,0,0,0.03)'
                  }}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                      }}
                      className="product-grid-image"
                    />
                  </div>
                  
                  {/* Detalles simplificados */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.4rem',
                    textAlign: 'center'
                  }}>
                    <span style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.25rem',
                      color: '#1A1A1A',
                      fontWeight: '400'
                    }}>
                      {product.name}
                    </span>
                    <span style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '0.95rem',
                      color: '#2F2F2F',
                      fontWeight: '500'
                    }}>
                      Bs. {product.price}
                    </span>
                    <button
                      className="btn-ver-detalle"
                      style={{
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        color: '#1A1A1A',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #1A1A1A',
                        paddingBottom: '2px',
                        marginTop: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Ver Detalle
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '6rem 2rem',
              backgroundColor: '#F8F7F4',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem'
            }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: '#1A1A1A' }}>No se encontraron modelos</h3>
              <p style={{ color: '#2F2F2F', maxWidth: '400px', margin: '0 auto', fontSize: '0.95rem', fontFamily: 'Poppins' }}>
                No tenemos modelos que coincidan con la categoría elegida en este momento.
              </p>
              <button 
                onClick={() => setSelectedCategory('Todos')} 
                className="btn btn-outline-dark"
                style={{ letterSpacing: '1px', fontSize: '0.8rem' }}
              >
                Ver Todo el Catálogo
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Estilos responsivos e interacciones */}
      <style>{`
        /* Efecto Hover en Botón Hero */
        .btn-ver-catalogo:hover {
          background-color: #FFFFFF !important;
          color: #1A1A1A !important;
        }

        /* Efecto Hover en Tarjeta de Producto */
        .catalog-product-card:hover .product-grid-image {
          transform: scale(1.05);
        }
        
        .catalog-product-card:hover .btn-ver-detalle {
          color: #D4AF37 !important;
          border-bottom-color: #D4AF37 !important;
        }

        /* Grid de Productos */
        .catalog-product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2.5rem 2rem;
        }

        /* Responsividad */
        @media (max-width: 1200px) {
          .catalog-product-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 992px) {
          .hero-catalog-title {
            font-size: 3.5rem !important;
          }
          .presentation-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            text-align: center;
          }
          .presentation-title {
            font-size: 2.5rem !important;
          }
          .catalog-product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .categories-list {
            gap: 1.5rem !important;
          }
        }

        @media (max-width: 600px) {
          .hero-catalog-title {
            font-size: 2.8rem !important;
          }
          .hero-catalog-subtitle {
            font-size: 0.9rem !important;
          }
          .catalog-product-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .categories-list {
            justify-content: center !important;
            gap: 1.25rem !important;
          }
          .category-text-btn {
            font-size: 0.85rem !important;
          }
        }
      `}</style>
    </div>
  );
}
