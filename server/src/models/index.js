// Auto-export all models - Mongoose creates collections on first use
import User from './User.js';
import Instrument from './Instrument.js';
import TradingPair from './TradingPair.js';
import Order from './Order.js';
import Trade from './Trade.js';
import Position from './Position.js';
import MarketConfig from './MarketConfig.js';
import NewsEvent from './NewsEvent.js';
import BotConfig from './BotConfig.js';
import MarginRules from './MarginRules.js';
import AdminAuditLog from './AdminAuditLog.js';
import ReplaySnapshot from './ReplaySnapshot.js';
import Notification from './Notification.js';
import OrderBook from './OrderBook.js';
import AbnormalActivity from './AbnormalActivity.js';
import LiquidityInjection from './LiquidityInjection.js';
import Candlestick from './Candlestick.js';
import SimulationMode from './SimulationMode.js';

export {
  User,
  Instrument,
  TradingPair,
  Order,
  Trade,
  Position,
  MarketConfig,
  NewsEvent,
  BotConfig,
  MarginRules,
  AdminAuditLog,
  ReplaySnapshot,
  Notification,
  OrderBook,
  AbnormalActivity,
  LiquidityInjection,
  Candlestick,
  SimulationMode,
};
