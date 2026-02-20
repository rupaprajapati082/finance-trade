import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Instrument from '../models/Instrument.js';
import MarketConfig from '../models/MarketConfig.js';
import TradingPair from '../models/TradingPair.js';
import BotConfig from '../models/BotConfig.js';
import MarginRules from '../models/MarginRules.js';

/**
 * Step 1: Connect MongoDB
 * Step 2: Auto-create all collections by inserting/updating docs
 * Collections: users, instruments, marketconfigs, tradingpairs, botconfigs,
 * marginrules, orders, trades, positions, newsevents, adminauditlogs,
 * replaysnapshots, notifications, orderbooks, abnormalactivities,
 * liquidityinjections, candlesticks, simulationmodes
 */
const seed = async () => {
  console.log('Step 1: Connecting to MongoDB...');
  await connectDB();

  console.log('Step 2: Creating Users...');
  const hashed = await bcrypt.hash('admin123', 10);
  await User.findOneAndUpdate(
    { email: 'admin@market.com' },
    { email: 'admin@market.com', password: hashed, name: 'Admin', role: 'admin', balance: 0, walletInitialized: true },
    { upsert: true, new: true }
  );

  const marketPwd = await bcrypt.hash('market', 10);
  await User.findOneAndUpdate(
    { email: 'market@system.com' },
    { email: 'market@system.com', password: marketPwd, name: 'Market Maker', role: 'trader', balance: 999999999, walletInitialized: true },
    { upsert: true, new: true }
  );

  const pwd = await bcrypt.hash('trader123', 10);
  await User.findOneAndUpdate(
    { email: 'trader@test.com' },
    { email: 'trader@test.com', password: pwd, name: 'Test Trader', role: 'trader', balance: 100000, walletInitialized: true },
    { upsert: true, new: true }
  );

  console.log('Step 3: Creating Instruments...');
  const symbols = [
    { symbol: 'AAPL', name: 'Apple Inc', basePrice: 180 },
    { symbol: 'GOOGL', name: 'Alphabet Inc', basePrice: 140 },
    { symbol: 'MSFT', name: 'Microsoft', basePrice: 380 },
    { symbol: 'AMZN', name: 'Amazon', basePrice: 175 },
    { symbol: 'TSLA', name: 'Tesla', basePrice: 245 },
  ];

  for (const s of symbols) {
    await Instrument.findOneAndUpdate(
      { symbol: s.symbol },
      { ...s, currentPrice: s.basePrice, volatility: 0.02, liquidity: 1000, isActive: true },
      { upsert: true, new: true }
    );
  }

  console.log('Step 4: Creating Market Config...');
  await MarketConfig.findOneAndUpdate(
    {},
    {
      status: 'stopped',
      marketOpen: false,
      circuitBreakerActive: false,
      volatilityLevel: 'medium',
      volatilityMultiplier: 1,
      liquidityMultiplier: 1,
      spreadControl: 0.001,
      priceMovementSpeed: 1,
      agentCount: 5,
    },
    { upsert: true, new: true }
  );

  console.log('Step 5: Creating Trading Pairs...');
  const pairs = [
    { symbol: 'AAPL/INR', base: 'AAPL', quote: 'INR', tickSize: 0.01, lotSize: 1 },
    { symbol: 'BTC/USDT', base: 'BTC', quote: 'USDT', tickSize: 0.01, lotSize: 0.001 },
  ];
  for (const p of pairs) {
    await TradingPair.findOneAndUpdate({ symbol: p.symbol }, p, { upsert: true });
  }

  console.log('Step 6: Creating Bot Config...');
  await BotConfig.findOneAndUpdate(
    {},
    {
      enabled: false,
      botTypes: { marketMaker: { enabled: false }, momentumTrader: { enabled: false }, noiseTrader: { enabled: false } },
      aggressiveness: 0.5,
      volumeLimit: 10000,
      volumeLimitPerOrder: 1000,
    },
    { upsert: true, new: true }
  );

  console.log('Step 7: Creating Margin Rules...');
  await MarginRules.findOneAndUpdate(
    {},
    {
      initialMarginPercent: 20,
      maintenanceMarginPercent: 10,
      maxLeverage: 10,
      liquidationThreshold: 90,
      killSwitchActive: false,
    },
    { upsert: true, new: true }
  );

  console.log('Step 8: Syncing indexes...');
  await mongoose.connection.syncIndexes?.().catch(() => {});

  console.log('\n✅ Seed complete! Collections created:');
  const colls = await mongoose.connection.db.listCollections().toArray();
  colls.forEach((c) => console.log('  -', c.name));

  console.log('\nLogin:');
  console.log('  Admin:  admin@market.com / admin123');
  console.log('  Trader: trader@test.com / trader123');

  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
