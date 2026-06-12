const express = require('express');
const reservationController = require('../controllers/reservationController');
const authMiddleware = require('../middleware/authMiddleware');
const injectContext = require('../middleware/injectContext');
const clearContext = require('../middleware/clearContext');
const { authorize } = require('../middleware/roleMiddleware');

const misReservasRouter = express.Router();
misReservasRouter.get('/', authMiddleware, authorize('CLIENTE'), injectContext, reservationController.getMyReservations, clearContext);

const reservasRouter = express.Router();
reservasRouter.post('/', authMiddleware, authorize('CLIENTE'), injectContext, reservationController.createReservation, clearContext);
reservasRouter.delete('/:id', authMiddleware, authorize('CLIENTE'), injectContext, reservationController.cancelReservation, clearContext);

const todasReservasRouter = express.Router();
todasReservasRouter.get('/', authMiddleware, authorize('GESTOR'), injectContext, reservationController.getAllReservations, clearContext);

module.exports = {
  misReservasRouter,
  reservasRouter,
  todasReservasRouter
};
