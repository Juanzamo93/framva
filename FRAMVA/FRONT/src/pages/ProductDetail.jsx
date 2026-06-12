import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useReservations } from '../context/ReservationContext';
import { useAuth } from '../context/AuthContext';
import { PRODUCT_IMAGES } from '../config/images';
import { ShieldAlert, CheckCircle, Calendar } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addReservation } = useReservations();
  const { currentUser } = useAuth();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === Number(id));
    if (foundProduct) {
      setProduct(foundProduct);
      document.title = `${foundProduct.name} | FRAMVA`;
      
      // Get images from centralized images.js PRODUCT_IMAGES
      const imagesConfig = PRODUCT_IMAGES[`PRODUCT_${foundProduct.id}`];
      setActiveImage(imagesConfig?.main || foundProduct.image);
      
      // Default select the first available size
      if (foundProduct.sizes && foundProduct.sizes.length > 0) {
        setSelectedSize(foundProduct.sizes[0]);
      }
      // Reset quantity
      setQuantity(1);
      setErrorMsg('');
      setSuccessMsg('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, products]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', marginBottom: '1rem' }}>Producto no encontrado</h2>
        <p style={{ color: '#2F2F2F', marginBottom: '2rem', fontFamily: 'Poppins' }}>El calzado que está buscando no existe o fue descontinuado.</p>
        <Link to="/catalogo" className="btn btn-outline-dark" style={{ letterSpacing: '1px' }}>Volver al Catálogo</Link>
      </div>
    );
  }

  // Gallery images from configuration
  const imagesConfig = PRODUCT_IMAGES[`PRODUCT_${product.id}`];
  const galleryImages = imagesConfig?.gallery || [product.image, product.image, product.image, product.image];

  // Related products (same layout as catalog)
  const relatedProducts = products
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleReservation = () => {
    setErrorMsg('');
    setSuccessMsg('');

    if (!selectedSize) {
      setErrorMsg('Por favor seleccione una talla antes de continuar.');
      return;
    }

    if (!currentUser) {
      // Redirect to login preserving navigation state
      navigate('/login', { 
        state: { 
          from: `/producto/${product.id}`, 
          message: 'Debe iniciar sesión para realizar una reserva.' 
        } 
      });
      return;
    }

    setIsSubmitting(true);
    const res = addReservation(product.id, selectedSize, quantity, currentUser.email);
    if (res.success) {
      setSuccessMsg(`¡Reserva realizada con éxito! Código: ${res.reservation.id}`);
      setTimeout(() => {
        navigate('/mis-reservas');
      }, 1500);
    } else {
      setErrorMsg(res.message || 'Ocurrió un error al procesar la reserva.');
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', padding: '3rem 0 8rem' }}>
      <div className="container">
        
        {/* 1. BREADCRUMBS */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          fontSize: '0.85rem',
          color: '#A29D95',
          fontFamily: 'Poppins, sans-serif',
          marginBottom: '3.5rem'
        }}>
          <Link to="/" style={{ color: '#2F2F2F', textDecoration: 'none' }} className="breadcrumb-link">Inicio</Link>
          <span>/</span>
          <Link to="/catalogo" style={{ color: '#2F2F2F', textDecoration: 'none' }} className="breadcrumb-link">Catálogo</Link>
          <span>/</span>
          <span style={{ color: '#A29D95', fontWeight: '400' }}>{product.name}</span>
        </nav>

        {/* 2. MAIN SECTION: 2 COLUMNS */}
        <div className="product-detail-layout" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'start'
        }}>
          
          {/* COLUMNA IZQUIERDA: IMAGEN PRINCIPAL + MINIATURAS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="product-gallery-container">
            {/* Imagen Principal */}
            <div style={{
              width: '100%',
              height: '580px',
              overflow: 'hidden',
              backgroundColor: '#F8F7F4',
              border: '1px solid rgba(0,0,0,0.03)'
            }} className="main-image-viewport">
              <img 
                src={activeImage} 
                alt={product.name} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            
            {/* Miniaturas de la Galería */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-start'
            }}>
              {galleryImages.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(imgUrl)}
                  style={{
                    width: '80px',
                    height: '80px',
                    padding: 0,
                    border: '1px solid',
                    borderColor: activeImage === imgUrl ? '#D4AF37' : 'rgba(0,0,0,0.06)',
                    backgroundColor: '#F8F7F4',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease'
                  }}
                  className="thumbnail-btn"
                >
                  <img 
                    src={imgUrl} 
                    alt={`Detalle ${index + 1}`} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: activeImage === imgUrl ? 1 : 0.7
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN DETALLADA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="product-info-panel">
            {/* Cabecera, Título y Precio */}
            <div>
              <span style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                color: '#D4AF37',
                fontWeight: '600',
                display: 'block'
              }}>
                {product.category}
              </span>
              
              <h1 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.8rem',
                fontWeight: '400',
                color: '#1A1A1A',
                marginTop: '0.5rem',
                marginBottom: '1rem',
                lineHeight: '1.2'
              }}>
                {product.name}
              </h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <span style={{ 
                  fontFamily: 'Poppins, sans-serif', 
                  fontSize: '1.8rem', 
                  fontWeight: '500', 
                  color: '#1A1A1A' 
                }}>
                  Bs. {product.price}
                </span>
                
                {product.stock && (
                  <span style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '0.75rem',
                    padding: '0.2rem 0.6rem',
                    backgroundColor: '#F8F7F4',
                    color: '#2F2F2F',
                    border: '1px solid rgba(0,0,0,0.06)',
                    fontWeight: '500'
                  }}>
                    Confección Artesanal
                  </span>
                )}
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #EAEAEA', margin: 0 }} />

            {/* Ficha Técnica Corta */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', fontSize: '0.95rem', fontFamily: 'Poppins' }}>
                <span style={{ width: '100px', fontWeight: '500', color: '#1A1A1A' }}>Material:</span>
                <span style={{ color: '#2F2F2F', fontWeight: '300' }}>{product.material || "100% Cuero Legítimo"}</span>
              </div>
              <div style={{ display: 'flex', fontSize: '0.95rem', fontFamily: 'Poppins' }}>
                <span style={{ width: '100px', fontWeight: '500', color: '#1A1A1A' }}>Color:</span>
                <span style={{ color: '#2F2F2F', fontWeight: '300' }}>{product.color || "Natural"}</span>
              </div>
            </div>

            {/* Descripción */}
            <div>
              <p style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: '1rem', 
                color: '#2F2F2F', 
                lineHeight: '1.8', 
                fontWeight: '300',
                margin: 0
              }}>
                {product.description}
              </p>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #EAEAEA', margin: 0 }} />

            {/* SELECTOR DE TALLAS */}
            <div>
              <h4 style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: '0.85rem', 
                fontWeight: '600', 
                textTransform: 'uppercase', 
                letterSpacing: '1px',
                marginBottom: '1rem',
                color: '#1A1A1A'
              }}>
                Seleccione Talla (Nacional)
              </h4>
              
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setErrorMsg(''); }}
                    style={{
                      width: '45px',
                      height: '45px',
                      border: '1px solid',
                      borderColor: selectedSize === size ? '#D4AF37' : '#EAEAEA',
                      backgroundColor: selectedSize === size ? '#FFFFFF' : '#FFFFFF',
                      color: selectedSize === size ? '#D4AF37' : '#2F2F2F',
                      fontWeight: selectedSize === size ? '700' : '400',
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    className="size-btn"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* SELECTOR DE CANTIDAD */}
            <div>
              <h4 style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontSize: '0.85rem', 
                fontWeight: '600', 
                textTransform: 'uppercase', 
                letterSpacing: '1px',
                marginBottom: '1rem',
                color: '#1A1A1A'
              }}>
                Cantidad
              </h4>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button 
                  onClick={decrementQty}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '1px solid #EAEAEA',
                    backgroundColor: '#FFFFFF',
                    color: '#1A1A1A',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  className="stepper-btn"
                >
                  -
                </button>
                <span style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  minWidth: '30px',
                  textAlign: 'center'
                }}>
                  {quantity}
                </span>
                <button 
                  onClick={incrementQty}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '1px solid #EAEAEA',
                    backgroundColor: '#FFFFFF',
                    color: '#1A1A1A',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  className="stepper-btn"
                >
                  +
                </button>
              </div>
            </div>

            {/* MENSAJES DE ERROR O ÉXITO */}
            {errorMsg && (
              <div style={{
                backgroundColor: 'rgba(178, 34, 34, 0.05)',
                color: '#B22222',
                padding: '1rem',
                borderLeft: '3px solid #B22222',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.9rem',
                fontFamily: 'Poppins'
              }}>
                <ShieldAlert size={18} />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div style={{
                backgroundColor: 'rgba(74, 124, 89, 0.05)',
                color: '#4A7C59',
                padding: '1rem',
                borderLeft: '3px solid #4A7C59',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.9rem',
                fontFamily: 'Poppins'
              }}>
                <CheckCircle size={18} />
                <span>{successMsg}</span>
              </div>
            )}

            {/* BOTÓN RESERVAR */}
            <button
              onClick={handleReservation}
              disabled={isSubmitting}
              className="btn-reservar-detail"
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: '#D4AF37',
                border: 'none',
                color: '#FFFFFF',
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.9rem',
                fontWeight: '600',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                transition: 'all 0.3s ease'
              }}
            >
              <Calendar size={18} />
              {isSubmitting ? 'Procesando...' : 'Reservar'}
            </button>

          </div>

        </div>

        {/* 3. PRODUCTOS RELACIONADOS */}
        <section style={{ marginTop: '9rem' }}>
          <h3 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '2rem',
            color: '#1A1A1A',
            fontWeight: '400',
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            También te puede interesar
          </h3>
          
          <div className="related-products-grid">
            {relatedProducts.map(prod => (
              <div 
                key={prod.id}
                onClick={() => navigate(`/producto/${prod.id}`)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  cursor: 'pointer'
                }}
                className="related-product-card"
              >
                {/* Contenedor de Imagen */}
                <div style={{
                  width: '100%',
                  height: '280px',
                  overflow: 'hidden',
                  backgroundColor: '#F8F7F4',
                  border: '1px solid rgba(0,0,0,0.03)'
                }}>
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    className="product-grid-image"
                  />
                </div>
                
                {/* Detalles del calzado */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.4rem',
                  textAlign: 'center'
                }}>
                  <span style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '1.15rem',
                    color: '#1A1A1A',
                    fontWeight: '400'
                  }}>
                    {prod.name}
                  </span>
                  <span style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '0.9rem',
                    color: '#2F2F2F',
                    fontWeight: '500'
                  }}>
                    Bs. {prod.price}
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
                      marginTop: '0.3rem',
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
        </section>

      </div>

      {/* Styled JSX for hovers and responsiveness */}
      <style>{`
        .breadcrumb-link:hover {
          color: #D4AF37 !important;
        }

        .thumbnail-btn:hover {
          border-color: #D4AF37 !important;
        }

        .size-btn:hover {
          border-color: #D4AF37 !important;
          color: #D4AF37 !important;
        }

        .stepper-btn:hover {
          border-color: #1A1A1A !important;
          background-color: #F8F7F4 !important;
        }

        .btn-reservar-detail:hover {
          background-color: #1A1A1A !important;
        }

        .related-product-card:hover .product-grid-image {
          transform: scale(1.05);
        }
        
        .related-product-card:hover .btn-ver-detalle {
          color: #D4AF37 !important;
          border-bottom-color: #D4AF37 !important;
        }

        .related-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        @media (max-width: 992px) {
          .product-detail-layout {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          .main-image-viewport {
            height: 450px !important;
          }
          .related-products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 2rem !important;
          }
        }

        @media (max-width: 600px) {
          .main-image-viewport {
            height: 350px !important;
          }
          .related-products-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .product-info-panel h1 {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
    </div>
  );
}
