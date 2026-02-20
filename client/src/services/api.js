const API = '/api';
const getToken = () => localStorage.getItem('token');

const req = async (path, opts = {}) => {
  const headers = { 'Content-Type': 'application/json', ...opts.headers };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const r = await fetch(API + path, { ...opts, headers });
  const data = r.ok ? await r.json().catch(() => ({})) : null;
  if (!r.ok) throw new Error(data?.message || 'Request failed');
  return data;
};

export const admin = {
  getConfig: () => req('/admin/market/config'),
  patchConfig: (body) => req('/admin/market/config', { method: 'PATCH', body: JSON.stringify(body) }),
  getStats: () => req('/admin/stats'),
  getInstruments: () => req('/admin/instruments'),
  addInstrument: (body) => req('/admin/instruments', { method: 'POST', body: JSON.stringify(body) }),
  patchInstrument: (id, body) => req(`/admin/instruments/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  getNews: () => req('/admin/news'),
  addNews: (body) => req('/admin/news', { method: 'POST', body: JSON.stringify(body) }),
  getTraders: () => req('/admin/traders'),
  patchTraderBalance: (id, balance) => req(`/admin/traders/${id}/balance`, { method: 'PATCH', body: JSON.stringify({ balance }) }),
  getLiquidityInjections: () => req('/admin/liquidity-injections'),
  getBotsConfig: () => req('/admin/bots/config'),
  patchBotsConfig: (body) => req('/admin/bots/config', { method: 'PATCH', body: JSON.stringify(body) }),
  getMarginRules: () => req('/admin/margin-rules'),
  patchMarginRules: (body) => req('/admin/margin-rules', { method: 'PATCH', body: JSON.stringify(body) }),
  killSwitch: () => req('/admin/kill-switch', { method: 'POST' }),
  getOrderBook: (symbol) => req(`/admin/order-book/${symbol || ''}`),
  getTradeTape: () => req('/admin/trade-tape'),
  getTopMovers: () => req('/admin/top-movers'),
  getAuditLogs: () => req('/admin/logs/audit'),
  getOrderLogs: () => req('/admin/logs/orders'),
  getTradeLogs: () => req('/admin/logs/trades'),
};

export const trader = {
  getDashboard: () => req('/trader/dashboard'),
  getInstruments: () => req('/trader/instruments'),
  getOrders: () => req('/trader/orders'),
  placeOrder: (body) => req('/trader/orders', { method: 'POST', body: JSON.stringify(body) }),
  cancelOrder: (id) => req(`/trader/orders/${id}`, { method: 'DELETE' }),
  getPositions: () => req('/trader/positions'),
  getPortfolio: () => req('/trader/portfolio'),
  getTrades: () => req('/trader/trades'),
  getRisk: () => req('/trader/risk'),
  getOrderBook: (symbol) => req(`/trader/order-book/${symbol}`),
  getRecentTrades: (symbol) => req(`/trader/recent-trades/${symbol || ''}`),
  getCandlesticks: (symbol) => req(`/trader/candlesticks/${symbol}`),
  getNotifications: () => req('/trader/notifications'),
  getSimulationMode: () => req('/trader/simulation/mode'),
  patchSimulationMode: (body) => req('/trader/simulation/mode', { method: 'PATCH', body: JSON.stringify(body) }),
  getReplaySnapshots: () => req('/trader/simulation/replay-snapshots'),
  getNews: () => req('/trader/news'),
};
