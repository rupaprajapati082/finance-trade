import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import * as order from '../controllers/orderController.js';

const router = express.Router();
router.use(protect);

router.get('/orders', order.getOrders);
router.post('/orders', order.placeOrder);
router.patch('/orders/:id', order.modifyOrder);
router.delete('/orders/:id', order.cancelOrder);
router.get('/positions', order.getPositions);
router.get('/portfolio', order.getPortfolio);
router.get('/trades', order.getTrades);
router.get('/trades/export', order.exportTrades);

export default router;
