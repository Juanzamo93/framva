import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ChevronRight } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <div className="product-card-container" style={{
      backgroundColor: '#FAF7F0', // Soft beige/linen card background from reference
      border: '1px solid rgba(197, 165, 114, 0.2)',
      borderRadius: '2px',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      position: 'relative',
      cursor: 'pointer',
      transition: 'var(--transition)',
      height: '100%'
    }}>
      {/* Heart Wishlist icon at top right */}
      <div style={{ position: 'absolute', top: '10px', right: '10px', color: 'var(--accent)', zIndex: 5 }}>
        <Heart size={16} />
      </div>

      {/* Fotografía Real de Calzado en el Catálogo */}
      <div style={{ 
        height: '160px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        backgroundColor: '#F5F1E9', // slightly darker background for shoe canvas
        border: '1px solid rgba(197, 165, 114, 0.1)',
        width: '100%',
        overflow: 'hidden'
      }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />

        <span className="badge badge-dark" style={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          fontSize: '0.6rem',
          letterSpacing: '0.5px'
        }}>
          {product.category}
        </span>
      </div>

      {/* Card Content details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', width: '100%' }}>
        <h3 style={{
          fontSize: '0.9rem',
          fontWeight: '600',
          fontFamily: 'var(--font-body)',
          color: 'var(--dark)',
          lineHeight: '1.4',
          margin: 0
        }}>
          {product.name}
        </h3>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          Tallas disp: {product.sizes.join(', ')}
        </span>
      </div>

      {/* Bottom details: price and button */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        marginTop: 'auto',
        paddingTop: '0.75rem',
        borderTop: '1px solid rgba(197, 165, 114, 0.15)'
      }}>
        <div>
          <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Precio</span>
          <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--dark)' }}>
            Bs. {product.price}
          </span>
        </div>
        
        <Link 
          to={`/producto/${product.id}`}
          style={{
            backgroundColor: 'var(--accent)',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--dark)',
            transition: 'var(--transition)'
          }}
          className="card-detail-circle"
        >
          <ChevronRight size={18} />
        </Link>
      </div>

      <style>{`
        .product-card-container:hover {
          background-color: var(--white) !important;
          border-color: var(--accent) !important;
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }
        .product-card-container:hover .card-detail-circle {
          background-color: var(--dark);
          color: var(--accent);
        }
      `}</style>
    </div>
  );
}
