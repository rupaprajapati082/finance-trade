import { trader } from './api';

export const tradeService = {
  placeOrder: (body) => trader.placeOrder(body),
  cancelOrder: (id) => trader.cancelOrder(id),
  getOrders: () => trader.getOrders(),
  getTrades: () => trader.getTrades(),
  getPositions: () => trader.getPositions(),
  getPortfolio: () => trader.getPortfolio(),
};
