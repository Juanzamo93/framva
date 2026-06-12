const express = require('express');
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');
const injectContext = require('../middleware/injectContext');
const clearContext = require('../middleware/clearContext');
const { authorize } = require('../middleware/roleMiddleware');

const productosRouter = express.Router();
productosRouter.post('/', authMiddleware, authorize('GESTOR'), injectContext, productController.createProduct, clearContext);
productosRouter.put('/:id', authMiddleware, authorize('GESTOR'), injectContext, productController.updateProduct, clearContext);
productosRouter.delete('/:id', authMiddleware, authorize('GESTOR'), injectContext, productController.deleteProduct, clearContext);

const variantesRouter = express.Router();
variantesRouter.post('/', authMiddleware, authorize('GESTOR'), injectContext, productController.createVariant, clearContext);
variantesRouter.put('/:id', authMiddleware, authorize('GESTOR'), injectContext, productController.updateVariant, clearContext);
variantesRouter.delete('/:id', authMiddleware, authorize('GESTOR'), injectContext, productController.deleteVariant, clearContext);

module.exports = {
  productosRouter,
  variantesRouter
};
