import MarketConfig from '../models/MarketConfig.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import Trade from '../models/Trade.js';
import Instrument from '../models/Instrument.js';
import BotConfig from '../models/BotConfig.js';
import MarginRules from '../models/MarginRules.js';
import AdminAuditLog from '../models/AdminAuditLog.js';
import ReplaySnapshot from '../models/ReplaySnapshot.js';
import OrderBook from '../models/OrderBook.js';
import AbnormalActivity from '../models/AbnormalActivity.js';
import LiquidityInjection from '../models/LiquidityInjection.js';
import TradingPair from '../models/TradingPair.js';
import NewsEvent from '../models/NewsEvent.js';
import * as botService from '../services/botService.js';
import * as newsService from '../services/newsService.js';
import * as replayService from '../services/replayService.js';
import { getMarginRules } from '../engine/riskEngine.js';
import { logAdminAction } from '../utils/auditLog.js';

const getOrCreateConfig = async (model, defaults = {}) => {
  let doc = await model.findOne().sort({ createdAt: -1 });
  if (!doc) doc = await model.create(defaults);
  return doc;
};

export const getMarketConfig = async (req, res) => {
  try {
    const config = await getOrCreateConfig(MarketConfig);
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchMarketConfig = async (req, res) => {
  try {
    const config = await getOrCreateConfig(MarketConfig);
    const allowed = ['status', 'marketOpen', 'circuitBreakerActive', 'volatilityLevel', 'volatilityMultiplier', 'liquidityMultiplier', 'spreadControl', 'priceMovementSpeed', 'agentCount'];
    allowed.forEach((k) => { if (req.body[k] !== undefined) config[k] = req.body[k]; });
    config.lastUpdated = new Date();
    await config.save();
    await logAdminAction(req.user._id, 'MARKET_CONFIG_UPDATE', 'market', req.body);
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const marketOpen = async (req, res) => {
  try {
    const config = await getOrCreateConfig(MarketConfig);
    config.marketOpen = true;
    config.status = 'running';
    config.circuitBreakerActive = false;
    config.lastUpdated = new Date();
    await config.save();
    await logAdminAction(req.user._id, 'MARKET_OPEN', 'market', {});
    res.json({ message: 'Market opened', config });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const marketClose = async (req, res) => {
  try {
    const config = await MarketConfig.findOne().sort({ createdAt: -1 });
    if (config) {
      config.marketOpen = false;
      config.status = 'stopped';
      config.lastUpdated = new Date();
      await config.save();
    }
    await logAdminAction(req.user._id, 'MARKET_CLOSE', 'market', {});
    res.json({ message: 'Market closed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const marketHalt = async (req, res) => {
  try {
    const config = await MarketConfig.findOne().sort({ createdAt: -1 });
    if (config) {
      config.circuitBreakerActive = true;
      config.status = 'halted';
      config.lastUpdated = new Date();
      await config.save();
    }
    await logAdminAction(req.user._id, 'CIRCUIT_BREAKER', 'market', { action: 'halt' });
    res.json({ message: 'Trading halted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const marketResume = async (req, res) => {
  try {
    const config = await MarketConfig.findOne().sort({ createdAt: -1 });
    if (config) {
      config.circuitBreakerActive = false;
      config.status = 'running';
      config.lastUpdated = new Date();
      await config.save();
    }
    await logAdminAction(req.user._id, 'CIRCUIT_BREAKER', 'market', { action: 'resume' });
    res.json({ message: 'Trading resumed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const [userCount, instrumentCount, orderCount, tradeCount] = await Promise.all([
      User.countDocuments({ role: 'trader', isActive: true }),
      Instrument.countDocuments({ isActive: true }),
      Order.countDocuments({ status: { $in: ['pending', 'partial'] } }),
      Trade.countDocuments(),
    ]);
    const config = await MarketConfig.findOne().sort({ createdAt: -1 });
    res.json({ users: userCount, instruments: instrumentCount, openOrders: orderCount, totalTrades: tradeCount, marketStatus: config?.status || 'stopped' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTraders = async (req, res) => {
  try {
    const traders = await User.find({ role: 'trader' }).select('-password').sort({ createdAt: -1 });
    res.json(traders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchTraderBalance = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate({ _id: req.params.id, role: 'trader' }, { balance: req.body.balance }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'Trader not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getInstruments = async (req, res) => {
  try {
    const instruments = await Instrument.find().sort({ symbol: 1 });
    res.json(instruments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addInstrument = async (req, res) => {
  try {
    const { symbol, name, basePrice, volatility, liquidity } = req.body;
    const instrument = await Instrument.create({ symbol: symbol?.toUpperCase(), name: name || symbol, basePrice: basePrice || 100, currentPrice: basePrice || 100, volatility: volatility ?? 0.02, liquidity: liquidity ?? 1000 });
    res.status(201).json(instrument);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchInstrument = async (req, res) => {
  try {
    const instrument = await Instrument.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!instrument) return res.status(404).json({ message: 'Instrument not found' });
    res.json(instrument);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBotsConfig = async (req, res) => {
  try {
    const config = await botService.getBotConfig();
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchBotsConfig = async (req, res) => {
  try {
    const config = await botService.updateBotConfig(req.body);
    await logAdminAction(req.user._id, 'BOT_CONFIG_UPDATE', 'bots', req.body);
    res.json(config);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getNews = async (req, res) => {
  try {
    const events = await newsService.listNews(100);
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addNews = async (req, res) => {
  try {
    const event = await newsService.createNews(req.body);
    await logAdminAction(req.user._id, 'NEWS_CREATE', event._id, { title: event.title });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const triggerNews = async (req, res) => {
  try {
    const event = await newsService.triggerNews(req.params.id);
    if (!event) return res.status(404).json({ message: 'News event not found' });
    await logAdminAction(req.user._id, 'NEWS_TRIGGER', event._id, { title: event.title });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMarginRulesHandler = async (req, res) => {
  try {
    const rules = await getMarginRules();
    res.json(rules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const patchMarginRules = async (req, res) => {
  try {
    const rules = await getMarginRules();
    const allowed = ['initialMarginPercent', 'maintenanceMarginPercent', 'maxLeverage', 'liquidationThreshold'];
    allowed.forEach((k) => { if (req.body[k] !== undefined) rules[k] = req.body[k]; });
    rules.lastUpdated = new Date();
    await rules.save();
    await logAdminAction(req.user._id, 'MARGIN_RULES_UPDATE', 'margin', req.body);
    res.json(rules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const killSwitch = async (req, res) => {
  try {
    const rules = await getMarginRules();
    rules.killSwitchActive = true;
    rules.killSwitchReason = req.body.reason || 'Emergency stop';
    rules.lastUpdated = new Date();
    await rules.save();
    const config = await MarketConfig.findOne().sort({ createdAt: -1 });
    if (config) { config.status = 'halted'; config.marketOpen = false; await config.save(); }
    await logAdminAction(req.user._id, 'KILL_SWITCH', 'market', { reason: rules.killSwitchReason });
    res.json({ message: 'Kill switch activated', rules });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const killSwitchDisable = async (req, res) => {
  try {
    const rules = await MarginRules.findOne().sort({ createdAt: -1 });
    if (rules) { rules.killSwitchActive = false; rules.killSwitchReason = null; rules.lastUpdated = new Date(); await rules.save(); }
    await logAdminAction(req.user._id, 'KILL_SWITCH_DISABLE', 'market', {});
    res.json({ message: 'Kill switch disabled' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrderBook = async (req, res) => {
  try {
    const symbol = req.params.symbol?.toUpperCase();
    const bids = await OrderBook.find(symbol ? { symbol, side: 'buy' } : { side: 'buy' }).sort({ price: -1 }).limit(20);
    const asks = await OrderBook.find(symbol ? { symbol, side: 'sell' } : { side: 'sell' }).sort({ price: 1 }).limit(20);
    res.json({ bids, asks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAuditLogs = async (req, res) => {
  try {
    const logs = await AdminAuditLog.find().sort({ createdAt: -1 }).limit(100).populate('adminId', 'email name');
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createReplaySnapshot = async (req, res) => {
  try {
    const snapshot = await replayService.createSnapshot(req.body.name, req.body.description);
    await logAdminAction(req.user._id, 'REPLAY_SNAPSHOT', snapshot._id, { name: snapshot.name });
    res.status(201).json(snapshot);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
