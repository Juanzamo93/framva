import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { IMAGES } from '../config/images';

const ReservationContext = createContext();

const mapCategory = (name) => {
  const lowercase = name.toLowerCase();
  if (lowercase.includes('botín') || lowercase.includes('botin')) return 'Botines';
  if (lowercase.includes('calado')) return 'Calados';
  if (lowercase.includes('tradicional')) return 'Tradicionales';
  return 'Zapatos de Cholita';
};

const getProductImageByName = (name) => {
  const lowercase = name.toLowerCase();
  if (lowercase.includes("velvet") || lowercase.includes("imperial")) return IMAGES.PRODUCT_1;
  if (lowercase.includes("gala") || lowercase.includes("brillante")) return IMAGES.PRODUCT_2;
  if (lowercase.includes("tradición") || lowercase.includes("dorada")) return IMAGES.PRODUCT_3;
  if (lowercase.includes("andino") || lowercase.includes("ocre")) return IMAGES.PRODUCT_4;
  if (lowercase.includes("sendero") || lowercase.includes("miel")) return IMAGES.PRODUCT_5;
  if (lowercase.includes("nocturno") || lowercase.includes("negro")) return IMAGES.PRODUCT_6;
  if (lowercase.includes("loto") || lowercase.includes("flor")) return IMAGES.PRODUCT_7;
  if (lowercase.includes("brisa") || lowercase.includes("estival")) return IMAGES.PRODUCT_8;
  if (lowercase.includes("fiesta")) return IMAGES.PRODUCT_9;
  if (lowercase.includes("doña franciscar") || lowercase.includes("francisca")) return IMAGES.PRODUCT_10;
  if (lowercase.includes("don francisco")) return IMAGES.PRODUCT_11;
  if (lowercase.includes("confort diario")) return IMAGES.PRODUCT_12;

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash % 12) + 1;
  return IMAGES[`PRODUCT_${index}`] || IMAGES.PRODUCT_1;
};

const mapStatus = (dbStatus) => {
  if (dbStatus === 'PENDIETE' || dbStatus === 'PENDIENTE') return 'Pendiente';
  if (dbStatus === 'CONFIRMADA') return 'Confirmada';
  if (dbStatus === 'CANCELADA') return 'Cancelada';
  if (dbStatus === 'ENTREGADA') return 'Entregada';
  return dbStatus;
};

export const ReservationProvider = ({ children }) => {
  const { currentUser, logout, API_URL } = useAuth();
  const [products, setProducts] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  // Wrapper global para peticiones con manejo de expiración de token
  const fetchWithAuth = async (url, options = {}) => {
    try {
      const response = await fetch(url, options);
      if (response.status === 401 || response.status === 403) {
        logout();
        window.location.href = '/login';
        const errorMsg = 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.';
        alert(errorMsg);
        throw new Error(errorMsg);
      }
      return response;
    } catch (err) {
      console.error('API Fetch Error:', err);
      throw err;
    }
  };

  // Fetch Catalogo
  const fetchProducts = async () => {
    try {
      const headers = {};
      if (currentUser?.token) {
        headers['Authorization'] = `Bearer ${currentUser.token}`;
      }
      const response = await fetchWithAuth(`${API_URL}/catalogo`, { headers });
      if (!response.ok) throw new Error('Error al cargar catálogo');
      const data = await response.json();
      
      // Grouping variants by product name
      const grouped = {};
      data.forEach((row, index) => {
        const name = row.producto_nombre;
        if (!grouped[name]) {
          grouped[name] = {
            id: row.id_producto || index + 1,
            name: name,
            description: `Calzado exclusivo de la línea ${name}, elaborado 100% de cuero legítimo por artesanos bolivianos.`,
            price: Number(row.precio) || 300,
            category: mapCategory(name),
            image: getProductImageByName(name),
            stock: 0,
            sizes: new Set(),
            colors: new Set(),
            details: "Forro de cuero natural, plantilla confort acolchada y base flexible antideslizante.",
            material: "Cuero natural",
            featured: index < 4,
            variants: []
          };
        }
        if (row.talla) grouped[name].sizes.add(row.talla);
        if (row.color) grouped[name].colors.add(row.color);
        grouped[name].stock += Number(row.stock) || 0;
        grouped[name].variants.push({
          id_variante: row.id_variante,
          talla: row.talla,
          color: row.color,
          stock: Number(row.stock) || 0,
          precio: Number(row.precio) || 300
        });
      });

      const parsedProducts = Object.values(grouped).map(p => ({
        ...p,
        sizes: Array.from(p.sizes).sort((a, b) => Number(a) - Number(b)),
        colors: Array.from(p.colors)
      }));

      setProducts(parsedProducts);
      return parsedProducts;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  };

  // Fetch Reservas
  const fetchReservations = async () => {
    if (!currentUser?.token) return;
    try {
      let url = `${API_URL}/mis-reservas`;
      if (currentUser.role === 'admin') {
        url = `${API_URL}/todas-reservas`;
      }
      const response = await fetchWithAuth(url, {
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (!response.ok) throw new Error('Error al cargar reservas');
      const data = await response.json();

      const mapped = data.map(res => ({
        id: res.id_reserva,
        userEmail: res.email_enmascarado || currentUser.email,
        name: res.cliente_nombre ? `${res.cliente_nombre} ${res.cliente_apellido}` : currentUser.name,
        productId: res.producto_nombre,
        productName: res.producto_nombre,
        productImage: getProductImageByName(res.producto_nombre),
        quantity: res.cantidad,
        size: res.talla,
        price: Number(res.precio_unitario),
        date: res.fecha_reserva,
        status: mapStatus(res.estado)
      }));

      setReservations(mapped);
    } catch (error) {
      console.error('Error fetching reservations:', error);
    }
  };

  // Fetch Auditoría
  const fetchAuditLogs = async () => {
    if (!currentUser?.token || currentUser.role !== 'auditor') return [];
    try {
      const response = await fetchWithAuth(`${API_URL}/auditoria`, {
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (!response.ok) throw new Error('Error al cargar auditoría');
      const data = await response.json();

      const mapped = data.map(log => ({
        id: log.id_evento,
        timestamp: log.fecha_hora,
        usuario: log.usuario_real,
        ip: log.ip_origen || '127.0.0.1',
        operacion: `${log.modulo || 'SISTEMA'}_${log.accion}`.toUpperCase(),
        nivel: log.accion === 'DELETE' || log.accion === 'FALLIDO' ? 'WARNING' : 'INFO',
        detalle: log.descripcion ? JSON.stringify(log.descripcion) : `Operación de ${log.accion} en ${log.modulo}`
      }));

      setAuditLogs(mapped);
      return mapped;
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      return [];
    }
  };

  useEffect(() => {
    if (!currentUser || currentUser.role === 'customer' || currentUser.role === 'admin') {
      fetchProducts();
    }
    if (currentUser) {
      if (currentUser.role === 'customer' || currentUser.role === 'admin') {
        fetchReservations();
      }
      if (currentUser.role === 'auditor') {
        fetchAuditLogs();
      }
    } else {
      setReservations([]);
      setAuditLogs([]);
    }
  }, [currentUser]);

  // Crear Reserva
  const addReservation = async (productId, size, quantity, userEmail) => {
    const product = products.find(p => p.id === productId || p.name === productId);
    if (!product) return { success: false, message: "Producto no encontrado" };

    let targetVariant = product.variants.find(v => String(v.talla) === String(size));
    
    if (!targetVariant || !targetVariant.id_variante) {
      try {
        const headers = currentUser?.token ? { 'Authorization': `Bearer ${currentUser.token}` } : {};
        const response = await fetchWithAuth(`${API_URL}/catalogo/${encodeURIComponent(product.name)}`, { headers });
        if (response.ok) {
          const detailVariants = await response.json();
          targetVariant = detailVariants.find(v => String(v.talla) === String(size));
        }
      } catch (err) {
        console.error('Error fetching details for variant mapping:', err);
      }
    }

    if (!targetVariant || !targetVariant.id_variante) {
      return { success: false, message: `La talla ${size} no está disponible actualmente.` };
    }

    try {
      const response = await fetchWithAuth(`${API_URL}/reservas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify({
          id_variante: targetVariant.id_variante,
          cantidad: Number(quantity)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || errorData.message || 'Error al registrar la reserva.');
      }

      await fetchReservations();
      await fetchProducts(); // refrescar stock
      return { success: true, reservation: { id: "API" } };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  // Cancelar Reserva
  const deleteReservation = async (reservationId) => {
    try {
      const response = await fetchWithAuth(`${API_URL}/reservas/${reservationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || errorData.message || 'Error al cancelar la reserva.');
      }

      await fetchReservations();
      await fetchProducts(); // restaurar stock
      return { success: true };
    } catch (error) {
      console.error(error);
      alert(error.message);
      return { success: false };
    }
  };

  // Dummy status update for gestor UI
  const updateReservationStatus = (reservationId, newStatus) => {
    setReservations(prev => 
      prev.map(res => res.id === reservationId ? { ...res, status: newStatus } : res)
    );
  };

  // Crear Producto y sus variantes
  const addProduct = async (newProduct) => {
    try {
      // 1. Crear producto
      const response = await fetchWithAuth(`${API_URL}/productos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify({
          nombre: newProduct.name,
          activo: true
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al crear el producto.');
      }

      // 2. Obtener la lista actualizada de productos para encontrar su ID
      const updatedList = await fetchProducts();
      const created = updatedList.find(p => p.name === newProduct.name);

      if (created && created.id) {
        // 3. Crear variante para cada talla
        const sizes = newProduct.sizes || [35, 36, 37, 38, 39, 40];
        for (const size of sizes) {
          await fetchWithAuth(`${API_URL}/variantes`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${currentUser.token}`
            },
            body: JSON.stringify({
              id_producto: created.id,
              talla: String(size),
              color: newProduct.color || 'Varios',
              stock: Number(newProduct.stock) || 10,
              precio: Number(newProduct.price) || 300,
              activo: true
            })
          });
        }
        await fetchProducts();
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert(error.message);
    }
  };

  // Actualizar Producto
  const updateProduct = async (productId, newName) => {
    try {
      const response = await fetchWithAuth(`${API_URL}/productos/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify({
          nombre: newName,
          activo: true
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al actualizar el producto.');
      }

      await fetchProducts();
      return { success: true };
    } catch (error) {
      console.error('Error updating product:', error);
      alert(error.message);
      return { success: false };
    }
  };

  // Eliminar Producto
  const deleteProduct = async (productId) => {
    try {
      const response = await fetchWithAuth(`${API_URL}/productos/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al eliminar el producto.');
      }

      await fetchProducts();
      return { success: true };
    } catch (error) {
      console.error('Error deleting product:', error);
      alert(error.message);
      return { success: false };
    }
  };

  return (
    <ReservationContext.Provider value={{
      products,
      reservations,
      auditLogs,
      addReservation,
      updateReservationStatus,
      deleteReservation,
      addProduct,
      fetchProducts,
      fetchReservations,
      fetchAuditLogs,
      updateProduct,
      deleteProduct
    }}>
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservations = () => {
  return useContext(ReservationContext);
};
