import React, { useState, useEffect } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import { useReservations } from '../context/ReservationContext';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBag, 
  CalendarCheck, 
  Users, 
  TrendingUp, 
  Plus, 
  Check, 
  X, 
  AlertCircle,
  Truck,
  Eye,
  Layers,
  FileText,
  Trash2
} from 'lucide-react';
import { IMAGES } from '../config/images';

export default function AdminPanel() {
  const { currentUser } = useAuth();
  const { products, reservations, updateReservationStatus, deleteReservation, addProduct, auditLogs, fetchAuditLogs, updateProduct, deleteProduct } = useReservations();
  const [activeTab, setActiveTab] = useState(currentUser?.role === 'auditor' ? 'auditoria' : 'dashboard');

  useEffect(() => {
    if (activeTab === 'auditoria') {
      fetchAuditLogs();
    }
  }, [activeTab]);

  useEffect(() => {
    document.title = "Panel de Administración | FRAMVA";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Estados locales para simulación visual
  const [showProductModal, setShowProductModal] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('Zapatos de Cholita');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductStock, setNewProductStock] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductMaterial, setNewProductMaterial] = useState('');
  const [newProductColor, setNewProductColor] = useState('');
  const [newProductDetails, setNewProductDetails] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Simular envío de producto nuevo
  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice) {
      alert('Complete los campos obligatorios');
      return;
    }

    addProduct({
      name: newProductName,
      category: newProductCategory,
      price: Number(newProductPrice),
      stock: Number(newProductStock) || 10,
      description: newProductDesc || "Calzado exclusivo de catálogo elaborado a mano.",
      image: IMAGES.PRODUCT_5, // Nubuck Miel como imagen por defecto
      sizes: [35, 36, 37, 38, 39, 40],
      featured: false,
      material: newProductMaterial || "Cuero legítimo",
      color: newProductColor || "Variado",
      details: newProductDetails || "Forro de cuero, plantilla confort acolchada y suela antideslizante."
    });

    // Resetear formulario
    setNewProductName('');
    setNewProductPrice('');
    setNewProductStock('');
    setNewProductDesc('');
    setNewProductMaterial('');
    setNewProductColor('');
    setNewProductDetails('');
    setShowProductModal(false);
    
    // Mostrar Toast
    setToastMessage('¡Calzado agregado al catálogo simulado!');
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleStatusChange = (reservationId, newStatus) => {
    updateReservationStatus(reservationId, newStatus);
    setToastMessage(`Reserva ${reservationId} actualizada a ${newStatus}`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleDeleteRes = (reservationId) => {
    if (window.confirm(`¿Está seguro de eliminar la reserva ${reservationId}?`)) {
      deleteReservation(reservationId);
      setToastMessage(`Reserva ${reservationId} eliminada`);
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  // Cálculos estadísticos
  const totalSales = reservations
    .filter(res => res.status === 'Confirmada' || res.status === 'Entregada')
    .reduce((acc, res) => acc + (res.price * res.quantity), 0);

  const uniqueClients = new Set(reservations.map(res => res.userEmail)).size;

  // Formatear Fecha
  const formatDate = (isoString) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('es-BO', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return isoString;
    }
  };

  // Estilo de insignias de estado
  const getStatusBadge = (status) => {
    let color = '#E6A23C';
    let bgColor = 'rgba(230, 162, 60, 0.1)';
    if (status === 'Confirmada') {
      color = '#67C23A';
      bgColor = 'rgba(103, 194, 58, 0.1)';
    } else if (status === 'Entregada') {
      color = '#409EFF';
      bgColor = 'rgba(64, 158, 255, 0.1)';
    } else if (status === 'Cancelada') {
      color = '#F56C6C';
      bgColor = 'rgba(245, 108, 108, 0.1)';
    }

    return (
      <span style={{
        color,
        backgroundColor: bgColor,
        padding: '4px 10px',
        borderRadius: '3px',
        fontSize: '0.75rem',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {status}
      </span>
    );
  };

  // Mapped audit logs from DB

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#1A1A1A',
          color: '#D4AF37',
          padding: '1rem 1.5rem',
          borderRadius: '4px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
          fontFamily: 'Poppins, sans-serif',
          fontSize: '0.85rem',
          borderLeft: '4px solid #D4AF37',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          animation: 'slideUp 0.3s ease'
        }}>
          <Check size={16} />
          {toastMessage}
        </div>
      )}

      {/* DASHBOARD TAB VIEW */}
      {activeTab === 'dashboard' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* HERO ADMIN */}
          <div style={{
            position: 'relative',
            borderRadius: '4px',
            overflow: 'hidden',
            height: '220px',
            display: 'flex',
            alignItems: 'center',
            padding: '3rem',
            backgroundImage: `linear-gradient(to right, rgba(26,26,26,0.95), rgba(26,26,26,0.3)), url(${IMAGES.HERO_BG || IMAGES.CATEGORY_CHOLITA})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', zIndex: 2 }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#D4AF37', fontWeight: 600 }}>
                Consola Principal
              </span>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.25rem', color: '#FFFFFF', fontWeight: 400, margin: 0 }}>
                PANEL ADMINISTRADOR
              </h2>
              <p style={{ fontFamily: 'Poppins', color: '#FAF9F6', opacity: 0.8, fontSize: '0.9rem', maxWidth: '500px', margin: 0, fontWeight: 300 }}>
                Gestión global y control de operaciones de la marca. Visualice métricas, controle catálogos y valide las reservas de calzados.
              </p>
            </div>
          </div>

          {/* STATS METRICS GRID */}
          <div className="admin-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            
            {/* CARD 1: VENTAS */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '1px' }}>Ventas Confirmadas</span>
                <span style={{ fontFamily: 'Playfair Display', fontSize: '1.75rem', fontWeight: 600, color: '#1A1A1A' }}>Bs. {totalSales}</span>
              </div>
              <div style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: '#D4AF37', padding: '0.75rem', borderRadius: '50%' }}>
                <TrendingUp size={24} />
              </div>
            </div>

            {/* CARD 2: RESERVAS */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Reservas</span>
                <span style={{ fontFamily: 'Playfair Display', fontSize: '1.75rem', fontWeight: 600, color: '#1A1A1A' }}>{reservations.length}</span>
              </div>
              <div style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: '#D4AF37', padding: '0.75rem', borderRadius: '50%' }}>
                <CalendarCheck size={24} />
              </div>
            </div>

            {/* CARD 3: CLIENTES */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '1px' }}>Clientes Únicos</span>
                <span style={{ fontFamily: 'Playfair Display', fontSize: '1.75rem', fontWeight: 600, color: '#1A1A1A' }}>{uniqueClients}</span>
              </div>
              <div style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: '#D4AF37', padding: '0.75rem', borderRadius: '50%' }}>
                <Users size={24} />
              </div>
            </div>

            {/* CARD 4: PRODUCTOS */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '1px' }}>Calzados en Catálogo</span>
                <span style={{ fontFamily: 'Playfair Display', fontSize: '1.75rem', fontWeight: 600, color: '#1A1A1A' }}>{products.length}</span>
              </div>
              <div style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', color: '#D4AF37', padding: '0.75rem', borderRadius: '50%' }}>
                <ShoppingBag size={24} />
              </div>
            </div>

          </div>

          {/* LOWER GRID: RECENT RESERVATIONS & ACTIVITY TIMELINE */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '2rem' }} className="admin-double-panel">
            
            {/* RECENT RESERVATIONS LIST */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.12)' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', color: '#1A1A1A', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CalendarCheck size={18} style={{ color: '#D4AF37' }} />
                Reservas Recientes
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {reservations.slice(0, 3).map(res => (
                  <div key={res.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem', borderBottom: '1px solid #FAF9F6' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img src={res.productImage} alt={res.productName} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '2px' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1A1A1A' }}>{res.productName}</span>
                        <span style={{ fontSize: '0.75rem', color: '#A29D95' }}>Talla {res.size} | Cliente: {res.name || res.userEmail}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1A1A1A' }}>Bs. {res.price * res.quantity}</span>
                      {getStatusBadge(res.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TIMELINE ACTIVITIES */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.12)' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', color: '#1A1A1A', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={18} style={{ color: '#D4AF37' }} />
                Actividad de la Marca
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative', paddingLeft: '1.25rem', borderLeft: '1px dashed rgba(212, 175, 55, 0.3)' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-1.65rem', top: '2px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#D4AF37' }}></div>
                  <span style={{ fontSize: '0.7rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Hoy, 14:30</span>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#1A1A1A', fontWeight: 500 }}>Nueva Reserva Realizada</p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#6E6A64' }}>La clienta María Quispe reservó Cholita Imperial Velvet (Talla 37).</p>
                </div>
                
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-1.65rem', top: '2px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#A29D95' }}></div>
                  <span style={{ fontSize: '0.7rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ayer, 18:00</span>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#1A1A1A', fontWeight: 500 }}>Catálogo Actualizado</p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#6E6A64' }}>Se agregaron descripciones de material y color a los 12 calzados.</p>
                </div>

                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-1.65rem', top: '2px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#A29D95' }}></div>
                  <span style={{ fontSize: '0.7rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '0.5px' }}>10 Jun, 12:00</span>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#1A1A1A', fontWeight: 500 }}>Lanzamiento Mockup Fase 1</p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#6E6A64' }}>Frontend conectado completamente con estados en memoria.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* PRODUCTOS TAB VIEW */}
      {activeTab === 'productos' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.75rem', color: '#1A1A1A', margin: 0, fontWeight: 400 }}>Catálogo de Calzados</h2>
              <p style={{ color: '#6E6A64', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Administre y publique los modelos del catálogo de Don Francisco.</p>
            </div>
            <button 
              onClick={() => setShowProductModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: '#1A1A1A',
                color: '#FAF9F6',
                border: 'none',
                padding: '0.75rem 1.5rem',
                fontFamily: 'Poppins',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                borderRadius: '2px',
                transition: 'all 0.2s ease'
              }}
              className="btn-gold-hover"
            >
              <Plus size={16} />
              Agregar Calzado
            </button>
          </div>

          {/* PRODUCTS CARD GRID */}
          <div className="admin-products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {products.map(p => (
              <div key={p.id} style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1px solid rgba(197, 165, 114, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease'
              }} className="admin-product-card">
                
                {/* Product Image */}
                <div style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    backgroundColor: 'rgba(26,26,26,0.85)',
                    color: '#D4AF37',
                    padding: '3px 8px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    fontFamily: 'Poppins'
                  }}>
                    {p.category}
                  </span>
                </div>

                {/* Product Info */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>ID: #{p.id}</span>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', color: '#1A1A1A', margin: 0, fontWeight: 400 }}>{p.name}</h3>
                  </div>

                  <p style={{ fontSize: '0.8rem', color: '#6E6A64', margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '3.6em', lineHeight: '1.5' }}>
                    {p.description}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', borderTop: '1px solid #FAF9F6', borderBottom: '1px solid #FAF9F6', padding: '0.75rem 0', fontSize: '0.8rem', color: '#6E6A64' }}>
                    <span><strong>Color:</strong> {p.color || 'Variado'}</span>
                    <span><strong>Material:</strong> {p.material || 'Genuino'}</span>
                    <span><strong>Stock:</strong> {p.stock} pares</span>
                    <span><strong>Tallas:</strong> {p.sizes.join(', ')}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <span style={{ fontSize: '1.3rem', fontWeight: '700', color: '#1A1A1A', fontFamily: 'Playfair Display' }}>Bs. {p.price}</span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        onClick={() => {
                          const newName = prompt('Ingrese el nuevo nombre para este calzado:', p.name);
                          if (newName && newName.trim()) {
                            updateProduct(p.id, newName.trim());
                          }
                        }}
                        style={{ backgroundColor: 'transparent', border: '1px solid rgba(26,26,26,0.15)', color: '#1A1A1A', padding: '0.4rem 0.8rem', fontSize: '0.75rem', fontFamily: 'Poppins', cursor: 'pointer', fontWeight: '500' }}
                      >
                        Editar
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm(`¿Está seguro de eliminar el calzado "${p.name}" y todas sus variantes de forma permanente?`)) {
                            deleteProduct(p.id);
                          }
                        }}
                        style={{ backgroundColor: 'transparent', border: '1px solid rgba(245,108,108,0.25)', color: '#F56C6C', padding: '0.4rem 0.8rem', fontSize: '0.75rem', fontFamily: 'Poppins', cursor: 'pointer', fontWeight: '500' }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* CATEGORIAS TAB VIEW */}
      {activeTab === 'categorias' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.75rem', color: '#1A1A1A', margin: 0, fontWeight: 400 }}>Categorías del Catálogo</h2>
            <p style={{ color: '#6E6A64', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Distribución de modelos de calzados por categorías registradas.</p>
          </div>

          <div className="admin-categories-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            
            {/* CATEGORY CARD: CHOLITA */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden' }}>
                <img src={IMAGES.PRODUCT_1} alt="Cholita" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'Playfair Display', fontSize: '1.2rem', color: '#1A1A1A' }}>Zapatos de Cholita</h3>
              <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 600 }}>
                {products.filter(p => p.category === 'Zapatos de Cholita').length} Productos
              </span>
            </div>

            {/* CATEGORY CARD: BOTINES */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden' }}>
                <img src={IMAGES.PRODUCT_4} alt="Botines" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'Playfair Display', fontSize: '1.2rem', color: '#1A1A1A' }}>Botines</h3>
              <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 600 }}>
                {products.filter(p => p.category === 'Botines').length} Productos
              </span>
            </div>

            {/* CATEGORY CARD: CALADOS */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden' }}>
                <img src={IMAGES.PRODUCT_7} alt="Calados" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'Playfair Display', fontSize: '1.2rem', color: '#1A1A1A' }}>Calados</h3>
              <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 600 }}>
                {products.filter(p => p.category === 'Calados').length} Productos
              </span>
            </div>

            {/* CATEGORY CARD: TRADICIONALES */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '4px', border: '1px solid rgba(197, 165, 114, 0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden' }}>
                <img src={IMAGES.PRODUCT_10} alt="Tradicionales" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'Playfair Display', fontSize: '1.2rem', color: '#1A1A1A' }}>Tradicionales</h3>
              <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 600 }}>
                {products.filter(p => p.category === 'Tradicionales').length} Productos
              </span>
            </div>

          </div>

        </div>
      )}

      {/* RESERVAS TAB VIEW */}
      {activeTab === 'reservas' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.75rem', color: '#1A1A1A', margin: 0, fontWeight: 400 }}>Control de Reservas</h2>
            <p style={{ color: '#6E6A64', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Administre las solicitudes de reserva de clientes y cambie su estado de confirmación.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {reservations.length === 0 ? (
              <div style={{ backgroundColor: '#FFFFFF', padding: '3rem', borderRadius: '4px', textAlign: 'center', border: '1px solid rgba(197, 165, 114, 0.12)', color: '#A29D95' }}>
                <CalendarCheck size={48} style={{ color: '#D4AF37', marginBottom: '1rem', opacity: 0.6 }} />
                <p style={{ margin: 0, fontFamily: 'Playfair Display', fontSize: '1.25rem', color: '#1A1A1A' }}>No hay reservas en memoria</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem' }}>Las nuevas solicitudes se almacenarán en la sesión local.</p>
              </div>
            ) : (
              reservations.map(res => (
                <div key={res.id} style={{
                  backgroundColor: '#FFFFFF',
                  padding: '1.5rem',
                  borderRadius: '4px',
                  border: '1px solid rgba(197, 165, 114, 0.12)',
                  display: 'grid',
                  gridTemplateColumns: '70px 1.5fr 1fr 1fr 1.2fr',
                  alignItems: 'center',
                  gap: '2rem',
                  transition: 'all 0.3s ease'
                }} className="reservation-admin-row">
                  
                  {/* Shoe Image */}
                  <div style={{ width: '70px', height: '70px', borderRadius: '2px', overflow: 'hidden', border: '1px solid rgba(197, 165, 114, 0.15)' }}>
                    <img src={res.productImage} alt={res.productName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>

                  {/* Shoe and Code */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'Poppins', fontWeight: '600' }}>
                      Código: {res.id}
                    </span>
                    <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', fontWeight: '400', color: '#1A1A1A' }}>
                      {res.productName}
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontSize: '0.8rem', color: '#6E6A64', fontWeight: '300' }}>
                      Talla {res.size} | {res.quantity} par(es)
                    </span>
                  </div>

                  {/* Client */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '1.5px', fontFamily: 'Poppins', fontWeight: '500' }}>Cliente</span>
                    <span style={{ fontFamily: 'Poppins', fontSize: '0.9rem', color: '#1A1A1A', fontWeight: '500' }}>
                      {res.name || 'Cliente Web'}
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontSize: '0.75rem', color: '#6E6A64', fontWeight: '300' }}>
                      {res.userEmail}
                    </span>
                  </div>

                  {/* Date & Amount */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#A29D95', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'Poppins', fontWeight: '500' }}>Total & Fecha</span>
                    <span style={{ fontFamily: 'Poppins', fontSize: '1rem', color: '#1A1A1A', fontWeight: '600' }}>
                      Bs. {res.price * res.quantity}
                    </span>
                    <span style={{ fontFamily: 'Poppins', fontSize: '0.75rem', color: '#6E6A64', fontWeight: '300' }}>
                      {formatDate(res.date)}
                    </span>
                  </div>

                  {/* State and Control Actions */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
                    {getStatusBadge(res.status)}
                    
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      {res.status === 'Pendiente' && (
                        <>
                          <button 
                            onClick={() => handleStatusChange(res.id, 'Confirmada')}
                            style={{ display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(103, 194, 58, 0.1)', border: 'none', color: '#67C23A', padding: '4px 8px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', borderRadius: '2px' }}
                            title="Confirmar Reserva"
                          >
                            <Check size={12} /> Confirmar
                          </button>
                          <button 
                            onClick={() => handleStatusChange(res.id, 'Cancelada')}
                            style={{ display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(245, 108, 108, 0.1)', border: 'none', color: '#F56C6C', padding: '4px 8px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', borderRadius: '2px' }}
                            title="Rechazar Reserva"
                          >
                            <X size={12} /> Cancelar
                          </button>
                        </>
                      )}

                      {res.status === 'Confirmada' && (
                        <button 
                          onClick={() => handleStatusChange(res.id, 'Entregada')}
                          style={{ display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(64, 158, 255, 0.1)', border: 'none', color: '#409EFF', padding: '4px 8px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', borderRadius: '2px' }}
                          title="Marcar como Entregada"
                        >
                          <Truck size={12} /> Entregar
                        </button>
                      )}

                      <button 
                        onClick={() => handleDeleteRes(res.id)}
                        style={{ display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(245, 108, 108, 0.05)', border: '1px solid rgba(245, 108, 108, 0.15)', color: '#F56C6C', padding: '4px 8px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', borderRadius: '2px' }}
                        title="Eliminar registro"
                      >
                        <Trash2 size={12} /> Eliminar
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

        </div>
      )}

      {/* USUARIOS TAB VIEW */}
      {activeTab === 'usuarios' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.75rem', color: '#1A1A1A', margin: 0, fontWeight: 400 }}>Usuarios del Sistema</h2>
            <p style={{ color: '#6E6A64', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Cuentas con credenciales habilitadas para pruebas en entorno local.</p>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(197, 165, 114, 0.15)', borderRadius: '4px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#FAF9F6', borderBottom: '1px solid rgba(197, 165, 114, 0.15)', color: '#1A1A1A' }}>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: 600 }}>Usuario / Nombre</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: 600 }}>Correo Electrónico</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: 600 }}>Rol asignado</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: 600 }}>Clave de Acceso</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: 600 }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #FAF9F6' }}>
                  <td style={{ padding: '1.25rem 2rem', fontWeight: 500, color: '#1A1A1A' }}>Don Francisco</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#6E6A64' }}>admin@framva.com</td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <span style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', color: '#8A7010', padding: '2px 8px', borderRadius: '2px', fontSize: '0.75rem', fontWeight: 600 }}>admin</span>
                  </td>
                  <td style={{ padding: '1.25rem 2rem', fontFamily: 'monospace', color: '#6E6A64' }}>admin123</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#A29D95', fontSize: '0.8rem' }}>Sistema</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #FAF9F6' }}>
                  <td style={{ padding: '1.25rem 2rem', fontWeight: 500, color: '#1A1A1A' }}>María Quispe</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#6E6A64' }}>cliente@framva.com</td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <span style={{ backgroundColor: 'rgba(64, 158, 255, 0.1)', color: '#005bb7', padding: '2px 8px', borderRadius: '2px', fontSize: '0.75rem', fontWeight: 600 }}>customer</span>
                  </td>
                  <td style={{ padding: '1.25rem 2rem', fontFamily: 'monospace', color: '#6E6A64' }}>cliente123</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#A29D95', fontSize: '0.8rem' }}>Sistema</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #FAF9F6' }}>
                  <td style={{ padding: '1.25rem 2rem', fontWeight: 500, color: '#1A1A1A' }}>Juan Pérez</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#6E6A64' }}>gestor@framva.com</td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <span style={{ backgroundColor: 'rgba(103, 194, 58, 0.1)', color: '#2b7c00', padding: '2px 8px', borderRadius: '2px', fontSize: '0.75rem', fontWeight: 600 }}>gestor</span>
                  </td>
                  <td style={{ padding: '1.25rem 2rem', fontFamily: 'monospace', color: '#6E6A64' }}>gestor123</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#A29D95', fontSize: '0.8rem' }}>Sistema</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #FAF9F6' }}>
                  <td style={{ padding: '1.25rem 2rem', fontWeight: 500, color: '#1A1A1A' }}>Dr. Gómez</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#6E6A64' }}>auditor@framva.com</td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <span style={{ backgroundColor: 'rgba(144, 147, 153, 0.1)', color: '#606266', padding: '2px 8px', borderRadius: '2px', fontSize: '0.75rem', fontWeight: 600 }}>auditor</span>
                  </td>
                  <td style={{ padding: '1.25rem 2rem', fontFamily: 'monospace', color: '#6E6A64' }}>auditor123</td>
                  <td style={{ padding: '1.25rem 2rem', color: '#A29D95', fontSize: '0.8rem' }}>Sistema</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* AUDITORIA TAB VIEW */}
      {activeTab === 'auditoria' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.75rem', color: '#1A1A1A', margin: 0, fontWeight: 400 }}>Bitácora de Auditoría</h2>
            <p style={{ color: '#6E6A64', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Registro histórico de seguridad, accesos y operaciones realizadas en la plataforma.</p>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(197, 165, 114, 0.15)', borderRadius: '4px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#FAF9F6', borderBottom: '1px solid rgba(197, 165, 114, 0.15)', color: '#1A1A1A' }}>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Marca de Tiempo</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Usuario & IP</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Operación</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Nivel</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Detalle del Evento</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map(log => (
                  <tr key={log.id} style={{ borderBottom: '1px solid #FAF9F6' }}>
                    <td style={{ padding: '1rem 1.5rem', color: '#A29D95' }}>
                      {formatDate(log.timestamp)}
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: '#1A1A1A', fontWeight: 500 }}>
                      {log.usuario} <span style={{ fontSize: '0.75rem', color: '#6E6A64', fontWeight: 300 }}>({log.ip})</span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: '#D4AF37', fontWeight: 600, fontFamily: 'monospace' }}>
                      {log.operacion}
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        color: log.nivel === 'WARNING' ? '#C62828' : '#2E7D32', 
                        backgroundColor: log.nivel === 'WARNING' ? 'rgba(198,40,40,0.08)' : 'rgba(46,125,50,0.08)', 
                        padding: '2px 8px', 
                        fontSize: '0.65rem', 
                        fontWeight: '600',
                        borderRadius: '2px'
                      }}>{log.nivel}</span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: '#6E6A64' }}>{log.detalle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* PRODUCT MODAL */}
      {showProductModal && (
        <div style={{
          position: 'fixed',
          top: 0, right: 0, bottom: 0, left: 0,
          backgroundColor: 'rgba(26, 26, 26, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            width: '90%',
            maxWidth: '600px',
            padding: '2.5rem',
            borderRadius: '4px',
            border: '1px solid rgba(197, 165, 114, 0.25)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            animation: 'fadeIn 0.2s ease',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', color: '#1A1A1A', margin: 0 }}>Agregar Nuevo Calzado</h3>
              <button 
                onClick={() => setShowProductModal(false)}
                style={{ backgroundColor: 'transparent', border: 'none', color: '#A29D95', cursor: 'pointer' }}
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleAddProductSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Nombre del Calzado *</label>
                  <input 
                    type="text" 
                    value={newProductName} 
                    onChange={e => setNewProductName(e.target.value)} 
                    placeholder="Ej. Cholita Imperial Gold"
                    required
                    style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Categoría</label>
                  <select 
                    value={newProductCategory} 
                    onChange={e => setNewProductCategory(e.target.value)}
                    style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none', height: '100%' }}
                  >
                    <option value="Zapatos de Cholita">Zapatos de Cholita</option>
                    <option value="Botines">Botines</option>
                    <option value="Calados">Calados</option>
                    <option value="Tradicionales">Tradicionales</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Precio (Bs.) *</label>
                  <input 
                    type="number" 
                    value={newProductPrice} 
                    onChange={e => setNewProductPrice(e.target.value)} 
                    placeholder="350"
                    required
                    style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Stock Inicial</label>
                  <input 
                    type="number" 
                    value={newProductStock} 
                    onChange={e => setNewProductStock(e.target.value)} 
                    placeholder="10"
                    style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Color</label>
                  <input 
                    type="text" 
                    value={newProductColor} 
                    onChange={e => setNewProductColor(e.target.value)} 
                    placeholder="Ej. Ocre con hilos de oro"
                    style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Material</label>
                  <input 
                    type="text" 
                    value={newProductMaterial} 
                    onChange={e => setNewProductMaterial(e.target.value)} 
                    placeholder="Ej. Cuero Vacuno Curtido"
                    style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Descripción</label>
                <textarea 
                  value={newProductDesc} 
                  onChange={e => setNewProductDesc(e.target.value)} 
                  placeholder="Resumen del producto para catálogo..."
                  rows="3"
                  style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none', resize: 'vertical', fontFamily: 'Poppins' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A' }}>Detalles de Fabricación</label>
                <input 
                  type="text" 
                  value={newProductDetails} 
                  onChange={e => setNewProductDetails(e.target.value)} 
                  placeholder="Ej. 100% cuero natural, base de goma antideslizante."
                  style={{ padding: '0.6rem', border: '1px solid rgba(26,26,26,0.15)', outline: 'none' }}
                />
              </div>

              <button 
                type="submit" 
                style={{
                  backgroundColor: '#1A1A1A',
                  color: '#FAF9F6',
                  border: 'none',
                  padding: '0.85rem',
                  fontFamily: 'Poppins',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  borderRadius: '2px',
                  marginTop: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
                className="btn-gold-hover"
              >
                Agregar Calzado
              </button>

            </form>
          </div>
        </div>
      )}

      {/* Estilos CSS específicos */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .btn-gold-hover:hover {
          background-color: #D4AF37 !important;
          color: #1A1A1A !important;
        }
        .admin-product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.06);
        }

        @media (max-width: 1024px) {
          .admin-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .admin-products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .admin-categories-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .admin-double-panel {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 768px) {
          .admin-stats-grid {
            grid-template-columns: 1fr !important;
          }
          .admin-products-grid {
            grid-template-columns: 1fr !important;
          }
          .admin-categories-grid {
            grid-template-columns: 1fr !important;
          }
          .reservation-admin-row {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            padding: 1.5rem !important;
            text-align: center !important;
          }
          .reservation-admin-row > div {
            display: flex;
            flex-direction: column;
            align-items: center !important;
          }
          .reservation-admin-row > div:last-child {
            align-items: center !important;
            border-top: 1px dashed rgba(197,165,114,0.15);
            padding-top: 1rem;
          }
        }
      `}</style>

    </AdminLayout>
  );
}
