import User from '../models/User.js';
import Instrument from '../models/Instrument.js';
import MarketConfig from '../models/MarketConfig.js';
import MarginRules from '../models/MarginRules.js';
import Notification from '../models/Notification.js';
import NewsEvent from '../models/NewsEvent.js';
import SimulationMode from '../models/SimulationMode.js';
import ReplaySnapshot from '../models/ReplaySnapshot.js';
import { checkLiquidation } from '../engine/riskEngine.js';

export const initWallet = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, { walletInitialized: true, balance: 100000 }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Wallet initialized', balance: user.balance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getKyc = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('kyc');
    res.json(user?.kyc || { status: 'none' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchKyc = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, { 'kyc.status': req.body.status || 'pending', 'kyc.verifiedAt': req.body.status === 'verified' ? new Date() : null }, { new: true });
    res.json(user?.kyc || { status: 'none' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getDashboard = async (req, res) => {
  try {
    const config = await MarketConfig.findOne().sort({ createdAt: -1 });
    const instruments = await Instrument.find({ isActive: true }).select('symbol currentPrice basePrice').limit(20);
    const spread = 0.001;
    const prices = instruments.map((i) => ({
      symbol: i.symbol,
      price: i.currentPrice,
      bid: i.currentPrice * (1 - spread),
      ask: i.currentPrice * (1 + spread),
      change: i.basePrice ? ((i.currentPrice - i.basePrice) / i.basePrice * 100).toFixed(2) : 0,
    }));
    res.json({ marketStatus: config?.status || 'stopped', marketOpen: config?.marketOpen, halted: config?.circuitBreakerActive, prices });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getNews = async (req, res) => {
  try {
    const list = await NewsEvent.find().sort({ createdAt: -1 }).limit(50);
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSimulationMode = async (req, res) => {
  try {
    let mode = await SimulationMode.findOne({ userId: req.user._id });
    if (!mode) mode = await SimulationMode.create({ userId: req.user._id, mode: 'paper' });
    res.json(mode);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchSimulationMode = async (req, res) => {
  try {
    let sim = await SimulationMode.findOne({ userId: req.user._id });
    if (!sim) sim = await SimulationMode.create({ userId: req.user._id });
    if (req.body.mode) sim.mode = req.body.mode;
    if (req.body.replaySnapshotId) sim.replaySnapshotId = req.body.replaySnapshotId;
    await sim.save();
    res.json(sim);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReplaySnapshots = async (req, res) => {
  try {
    const list = await ReplaySnapshot.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getNotifications = async (req, res) => {
  try {
    const list = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(50);
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRisk = async (req, res) => {
  try {
    const risk = await checkLiquidation(req.user._id);
    const Position = (await import('../models/Position.js')).default;
    const positions = await Position.find({ userId: req.user._id });
    const marginRules = await MarginRules.findOne().sort({ createdAt: -1 });
    const user = await User.findById(req.user._id).select('balance');
    const totalEquity = (user?.balance || 0) + positions.reduce((s, p) => s + (p.quantity * (p.avgCost || 0)), 0);
    const alerts = [];
    if (marginRules?.killSwitchActive) alerts.push({ type: 'kill_switch', message: 'Market halted' });
    if (risk.liquidationImminent) alerts.push({ type: 'liquidation_warning', message: 'Margin critical' });
    res.json({ ...risk, totalEquity, alerts, marginRules: marginRules ? { initialMargin: marginRules.initialMarginPercent, maintenance: marginRules.maintenanceMarginPercent } : null });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
