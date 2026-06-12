import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#0F0E0D', // Solid deep black from reference
      color: '#A29D95', // Muted linen gray
      padding: '4rem 0 2rem',
      borderTop: '1px solid rgba(197, 165, 114, 0.15)',
      fontSize: '0.85rem'
    }}>
      <div className="container">
        
        {/* ROW: LOGO, CONTACT, SOCIALS */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2.5rem',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid rgba(197, 165, 114, 0.1)'
        }} className="footer-top-row">
          
          {/* LEFT: LOGO */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Monograma df en Oro */}
            <svg width="36" height="36" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
              <path d="M50 35C50 35 55 24 68 24C74 24 78 28 78 32" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M50 35V75C50 82 44 85 36 85" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M50 55C38 55 28 62 28 72C28 81 38 87 50 87" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M38 45H68" stroke="#C5A572" strokeWidth="5.5" strokeLinecap="round" />
            </svg>
            
            {/* Línea Divisora Vertical */}
            <div style={{ height: '28px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.3)' }}></div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--white)',
                fontSize: '1.25rem',
                fontWeight: '600',
                letterSpacing: '2px',
                lineHeight: 1
              }}>FRAMVA</span>
              <span style={{
                color: '#C5A572',
                fontSize: '0.55rem',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                fontWeight: '400'
              }}>Calzados Don Francisco</span>
            </div>
          </div>

          {/* CENTER: CONTACT DETAILS */}
          <div style={{
            display: 'flex',
            gap: '2.5rem',
            flexWrap: 'wrap'
          }} className="footer-contact-links">
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <MapPin size={16} style={{ color: 'var(--accent)' }} />
              <span>Calle Aroma #123, La Paz, Bolivia</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Phone size={16} style={{ color: 'var(--accent)' }} />
              <span>+591 712 34567</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Mail size={16} style={{ color: 'var(--accent)' }} />
              <span>info@framva.com</span>
            </div>

          </div>

          {/* RIGHT: SOCIAL MEDIA */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem'
          }}>
            <span style={{ color: 'var(--white)', fontSize: '0.8rem', letterSpacing: '0.5px' }}>
              Síguenos en
            </span>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {/* Facebook Outline SVG */}
              <a href="#" style={{ color: '#A29D95', display: 'flex', alignItems: 'center' }} onMouseOver={e => e.currentTarget.style.color = 'var(--white)'} onMouseOut={e => e.currentTarget.style.color = '#A29D95'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              {/* Instagram Outline SVG */}
              <a href="#" style={{ color: '#A29D95', display: 'flex', alignItems: 'center' }} onMouseOver={e => e.currentTarget.style.color = 'var(--white)'} onMouseOut={e => e.currentTarget.style.color = '#A29D95'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              {/* MessageCircle (WhatsApp) Outline SVG */}
              <a href="#" style={{ color: '#A29D95', display: 'flex', alignItems: 'center' }} onMouseOver={e => e.currentTarget.style.color = 'var(--white)'} onMouseOut={e => e.currentTarget.style.color = '#A29D95'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM: COPYRIGHT */}
        <div style={{
          paddingTop: '2rem',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: '#6B665E'
        }}>
          <p>© {new Date().getFullYear()} FRAMVA - Calzados Don Francisco. Todos los derechos reservados.</p>
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-top-row {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 1.5rem !important;
          }
          .footer-contact-links {
            flex-direction: column;
            gap: 1rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
