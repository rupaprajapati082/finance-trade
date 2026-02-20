import Order from '../models/Order.js';
import Trade from '../models/Trade.js';
import Position from '../models/Position.js';
import User from '../models/User.js';
import Instrument from '../models/Instrument.js';
import MarginRules from '../models/MarginRules.js';
import Notification from '../models/Notification.js';
import { matchOrder } from '../engine/orderMatchingEngine.js';

const getMarketUserId = async () => {
  const u = await User.findOne({ email: 'market@system.com' });
  return u?._id;
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(100).populate('instrumentId', 'symbol name');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const placeOrder = async (req, res) => {
  try {
    const { symbol, side, type, quantity, price, triggerPrice, timeInForce } = req.body;
    const instrument = await Instrument.findOne({ symbol: symbol?.toUpperCase(), isActive: true });
    if (!instrument) return res.status(404).json({ message: 'Instrument not found' });
    const validTypes = ['limit', 'market', 'stop_loss', 'take_profit'];
    if (!validTypes.includes(type)) return res.status(400).json({ message: 'Invalid order type' });
    if (!['buy', 'sell'].includes(side)) return res.status(400).json({ message: 'Invalid side' });
    if (!quantity || quantity < 1) return res.status(400).json({ message: 'Invalid quantity' });
    if (['limit', 'take_profit'].includes(type) && (!price || price <= 0)) return res.status(400).json({ message: 'Price required' });
    if (type === 'stop_loss' && (!triggerPrice || triggerPrice <= 0)) return res.status(400).json({ message: 'Trigger price required' });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const orderPrice = type === 'market' ? instrument.currentPrice : (price || triggerPrice);
    if (side === 'buy') {
      if (user.balance < quantity * orderPrice) return res.status(400).json({ message: 'Insufficient balance' });
    } else {
      const pos = await Position.findOne({ userId: req.user._id, symbol: instrument.symbol });
      if (!pos || pos.quantity < quantity) return res.status(400).json({ message: 'Insufficient shares' });
    }

    const order = await Order.create({
      userId: req.user._id,
      instrumentId: instrument._id,
      symbol: instrument.symbol,
      side,
      type,
      quantity,
      filledQuantity: 0,
      price: ['limit', 'take_profit'].includes(type) ? price : null,
      triggerPrice: type === 'stop_loss' ? triggerPrice : null,
      timeInForce: timeInForce || 'GTC',
    });

    if (type === 'market') {
      const marketUserId = await getMarketUserId();
      const fillQty = Math.min(quantity, Math.floor(instrument.liquidity / 10) || quantity);
      if (fillQty > 0) {
        order.filledQuantity = fillQty;
        order.status = fillQty >= quantity ? 'filled' : 'partial';
        await order.save();
        await Trade.create({
          buyerId: side === 'buy' ? req.user._id : marketUserId,
          sellerId: side === 'sell' ? req.user._id : marketUserId,
          instrumentId: instrument._id,
          symbol: instrument.symbol,
          quantity: fillQty,
          price: orderPrice,
          buyOrderId: side === 'buy' ? order._id : null,
          sellOrderId: side === 'sell' ? order._id : null,
        });
        if (side === 'buy') {
          user.balance -= fillQty * orderPrice;
          await user.save();
          let pos = await Position.findOne({ userId: req.user._id, symbol: instrument.symbol });
          if (!pos) pos = await Position.create({ userId: req.user._id, instrumentId: instrument._id, symbol: instrument.symbol, quantity: 0, avgCost: 0 });
          const newQty = pos.quantity + fillQty;
          pos.avgCost = (pos.avgCost * pos.quantity + fillQty * orderPrice) / newQty;
          pos.quantity = newQty;
          await pos.save();
        } else {
          user.balance += fillQty * orderPrice;
          await user.save();
          const pos = await Position.findOne({ userId: req.user._id, symbol: instrument.symbol });
          if (pos) { pos.quantity -= fillQty; if (pos.quantity <= 0) await Position.findByIdAndDelete(pos._id); else await pos.save(); }
        }
        await Notification.create({ userId: req.user._id, type: 'order_filled', title: 'Order Filled', message: `${side.toUpperCase()} ${fillQty} ${instrument.symbol} @ ${orderPrice}`, data: { orderId: order._id } });
      }
    }

    const updated = await Order.findById(order._id).populate('instrumentId', 'symbol name');
    res.status(201).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const modifyOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user._id });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (!['pending', 'partial'].includes(order.status)) return res.status(400).json({ message: 'Cannot modify' });
    if (req.body.quantity != null) order.quantity = req.body.quantity;
    if (req.body.price != null) order.price = req.body.price;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user._id });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (!['pending', 'partial'].includes(order.status)) return res.status(400).json({ message: 'Cannot cancel' });
    order.status = 'cancelled';
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPositions = async (req, res) => {
  try {
    const positions = await Position.find({ userId: req.user._id }).populate('instrumentId', 'symbol name currentPrice');
    res.json(positions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPortfolio = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('balance');
    const positions = await Position.find({ userId: req.user._id }).populate('instrumentId', 'symbol currentPrice');
    const totalValue = positions.reduce((sum, p) => sum + (p.quantity * (p.instrumentId?.currentPrice || p.avgCost)), 0);
    const marginRules = await MarginRules.findOne().sort({ createdAt: -1 });
    const marginUsed = positions.reduce((s, p) => s + (p.marginUsed || 0), 0);
    res.json({ balance: user?.balance, positions, totalEquity: (user?.balance || 0) + totalValue, marginUsed, availableMargin: (user?.balance || 0) - marginUsed, maxLeverage: marginRules?.maxLeverage || 10 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTrades = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 100, 500);
    const trades = await Trade.find({ $or: [{ buyerId: req.user._id }, { sellerId: req.user._id }] }).sort({ createdAt: -1 }).limit(limit).populate('instrumentId', 'symbol name');
    const withPnL = trades.map((t) => {
      const isBuy = t.buyerId?.toString?.() === req.user._id?.toString?.();
      return { ...t.toObject(), side: isBuy ? 'buy' : 'sell', cost: t.quantity * t.price, fee: t.fee || 0 };
    });
    res.json(withPnL);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const exportTrades = async (req, res) => {
  try {
    const trades = await Trade.find({ $or: [{ buyerId: req.user._id }, { sellerId: req.user._id }] }).sort({ createdAt: -1 }).limit(1000).populate('instrumentId', 'symbol');
    const csv = ['Date,Symbol,Side,Qty,Price,Fee'].concat(trades.map((t) => {
      const isBuy = t.buyerId?.toString?.() === req.user._id?.toString?.();
      return `${t.createdAt},${t.symbol},${isBuy ? 'buy' : 'sell'},${t.quantity},${t.price},${t.fee || 0}`;
    })).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=trade-history.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
