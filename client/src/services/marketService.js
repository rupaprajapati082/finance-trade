import { admin, trader } from './api';

export const marketService = {
  getInstruments: () => trader.getInstruments(),
  getOrderBook: (symbol) => trader.getOrderBook(symbol),
  getRecentTrades: (symbol) => trader.getRecentTrades(symbol),
  getCandlesticks: (symbol) => trader.getCandlesticks(symbol),
  getDashboard: () => trader.getDashboard(),
  getTopMovers: () => admin.getTopMovers(),
};
