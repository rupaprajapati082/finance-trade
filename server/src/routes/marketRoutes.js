import express from 'express';
import * as market from '../controllers/marketController.js';

const router = express.Router();

// Public market data (no auth required)
router.get('/instruments', market.getInstruments);
router.get('/order-book/:symbol', market.getOrderBook);
router.get('/recent-trades/:symbol?', market.getRecentTrades);
router.get('/candlesticks/:symbol', market.getCandlesticks);

export default router;
