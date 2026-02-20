import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';
import * as admin from '../controllers/adminController.js';
import MarketConfig from '../models/MarketConfig.js';
import Instrument from '../models/Instrument.js';
import Order from '../models/Order.js';
import Trade from '../models/Trade.js';

const router = express.Router();
router.use(protect);
router.use(adminOnly);

router.get('/market/config', admin.getMarketConfig);
router.patch('/market/config', admin.patchMarketConfig);
router.post('/market/open', admin.marketOpen);
router.post('/market/close', admin.marketClose);
router.post('/market/halt', admin.marketHalt);
router.post('/market/resume', admin.marketResume);
router.get('/stats', admin.getStats);
router.get('/traders', admin.getTraders);
router.patch('/traders/:id/balance', admin.patchTraderBalance);
router.get('/instruments', admin.getInstruments);
router.post('/instruments', admin.addInstrument);
router.patch('/instruments/:id', admin.patchInstrument);
router.get('/bots/config', admin.getBotsConfig);
router.patch('/bots/config', admin.patchBotsConfig);
router.get('/news', admin.getNews);
router.post('/news', admin.addNews);
router.post('/news/:id/trigger', admin.triggerNews);
router.get('/margin-rules', admin.getMarginRulesHandler);
router.patch('/margin-rules', admin.patchMarginRules);
router.post('/kill-switch', admin.killSwitch);
router.post('/kill-switch/disable', admin.killSwitchDisable);
router.get('/order-book/:symbol?', admin.getOrderBook);
router.get('/logs/audit', admin.getAuditLogs);
router.post('/replay/snapshot', admin.createReplaySnapshot);

router.get('/logs/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100).populate('userId', 'email name');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/logs/trades', async (req, res) => {
  try {
    const trades = await Trade.find().sort({ createdAt: -1 }).limit(100).populate('instrumentId', 'symbol');
    res.json(trades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/trade-tape', async (req, res) => {
  try {
    const trades = await Trade.find().sort({ createdAt: -1 }).limit(50).populate('instrumentId', 'symbol');
    res.json(trades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/top-movers', async (req, res) => {
  try {
    const instruments = await Instrument.find({ isActive: true });
    const withChange = instruments.map((i) => ({ ...i.toObject(), changePercent: i.basePrice ? ((i.currentPrice - i.basePrice) / i.basePrice * 100).toFixed(2) : 0 }));
    const gainers = [...withChange].sort((a, b) => (parseFloat(b.changePercent) || 0) - (parseFloat(a.changePercent) || 0)).slice(0, 10);
    const losers = [...withChange].sort((a, b) => (parseFloat(a.changePercent) || 0) - (parseFloat(b.changePercent) || 0)).slice(0, 10);
    res.json({ gainers, losers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/replay/snapshots', async (req, res) => {
  try {
    const ReplaySnapshot = (await import('../models/ReplaySnapshot.js')).default;
    const list = await ReplaySnapshot.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/liquidity-injections', async (req, res) => {
  try {
    const LiquidityInjection = (await import('../models/LiquidityInjection.js')).default;
    const list = await LiquidityInjection.find({ isActive: true });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
