const express = require('express');
const router = express.Router();
const catalogController = require('../controllers/catalogController');
const authMiddleware = require('../middleware/authMiddleware');
const injectContext = require('../middleware/injectContext');
const clearContext = require('../middleware/clearContext');

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authMiddleware(req, res, next);
  }
  // Default to anonymous client access
  req.user = { id_usuario: 0, nombre_usuario: 'anonymous', rol: 'CLIENTE' };
  next();
};

// GET /api/catalogo - Permisos: Público (con carga opcional de rol)
router.get('/', optionalAuth, injectContext, catalogController.getCatalog, clearContext);

// GET /api/catalogo/:param - Permisos: Público (con carga opcional de rol)
router.get('/:param', optionalAuth, injectContext, catalogController.getCatalogDetails, clearContext);

module.exports = router;
