const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const catalogRoutes = require('./routes/catalogRoutes');
const { misReservasRouter, reservasRouter, todasReservasRouter } = require('./routes/reservationRoutes');
const { productosRouter, variantesRouter } = require('./routes/productRoutes');
const auditRoutes = require('./routes/auditRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Registro de rutas
app.use('/api/auth', authRoutes);
app.use('/api/catalogo', catalogRoutes);
app.use('/api/mis-reservas', misReservasRouter);
app.use('/api/reservas', reservasRouter);
app.use('/api/todas-reservas', todasReservasRouter);
app.use('/api/productos', productosRouter);
app.use('/api/variantes', variantesRouter);
app.use('/api/auditoria', auditRoutes);

// Ruta base/salud
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Servidor FRAMVA operativo',
    time: new Date()
  });
});

// Manejo de error global
app.use((err, req, res, next) => {
  console.error("Global Error Handler:", err.stack);
  res.status(500).json({
    message: 'Error interno en el servidor.',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

module.exports = app;
