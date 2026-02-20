import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import * as trader from '../controllers/traderController.js';
import * as market from '../controllers/marketController.js';
import Notification from '../models/Notification.js';

const router = express.Router();
router.use(protect);

router.post('/wallet/init', trader.initWallet);
router.get('/kyc', trader.getKyc);
router.patch('/kyc', trader.patchKyc);
router.get('/dashboard', trader.getDashboard);
router.get('/news', trader.getNews);
router.get('/simulation/mode', trader.getSimulationMode);
router.patch('/simulation/mode', trader.patchSimulationMode);
router.get('/simulation/replay-snapshots', trader.getReplaySnapshots);
router.get('/notifications', trader.getNotifications);
router.patch('/notifications/:id/read', async (req, res) => {
  try {
    const n = await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, { isRead: true }, { new: true });
    if (!n) return res.status(404).json({ message: 'Not found' });
    res.json(n);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post('/notifications/read-all', async (req, res) => {
  try {
    await Notification.updateMany({ userId: req.user._id }, { isRead: true });
    res.json({ message: 'All marked read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get('/risk', trader.getRisk);

router.get('/instruments', market.getInstruments);
router.get('/order-book/:symbol', market.getOrderBook);
router.get('/recent-trades/:symbol?', market.getRecentTrades);
router.get('/candlesticks/:symbol', market.getCandlesticks);

export default router;
