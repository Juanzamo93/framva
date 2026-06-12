const express = require('express');
const router = express.Router();
const auditController = require('../controllers/auditController');
const authMiddleware = require('../middleware/authMiddleware');
const injectContext = require('../middleware/injectContext');
const clearContext = require('../middleware/clearContext');
const { authorize } = require('../middleware/roleMiddleware');

// GET /api/auditoria - Permisos: AUDITOR
router.get('/', authMiddleware, authorize('AUDITOR'), injectContext, auditController.getAuditLogs, clearContext);

module.exports = router;
