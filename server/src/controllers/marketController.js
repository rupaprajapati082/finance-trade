import Instrument from '../models/Instrument.js';
import OrderBook from '../models/OrderBook.js';
import Trade from '../models/Trade.js';
import Candlestick from '../models/Candlestick.js';

export const getInstruments = async (req, res) => {
  try {
    const instruments = await Instrument.find({ isActive: true }).sort({ symbol: 1 });
    res.json(instruments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrderBook = async (req, res) => {
  try {
    const symbol = req.params.symbol?.toUpperCase();
    const bids = await OrderBook.find({ symbol, side: 'buy' }).sort({ price: -1 }).limit(20);
    const asks = await OrderBook.find({ symbol, side: 'sell' }).sort({ price: 1 }).limit(20);
    res.json({ bids, asks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRecentTrades = async (req, res) => {
  try {
    const symbol = req.params.symbol?.toUpperCase();
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const match = symbol ? { symbol } : {};
    const trades = await Trade.find(match).sort({ createdAt: -1 }).limit(limit).populate('instrumentId', 'symbol');
    res.json(trades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCandlesticks = async (req, res) => {
  try {
    const { symbol } = req.params;
    const interval = req.query.interval || '1h';
    const limit = Math.min(parseInt(req.query.limit) || 100, 500);
    const candles = await Candlestick.find({ symbol: symbol.toUpperCase(), interval }).sort({ timestamp: -1 }).limit(limit);
    res.json(candles.reverse());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
