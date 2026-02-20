const API = '/api';
const getToken = () => localStorage.getItem('token');

export const getStoredUser = () => {
  try {
    const u = JSON.parse(localStorage.getItem('user'));
    const t = localStorage.getItem('token');
    if (u && t) return { ...u, token: t };
  } catch {}
  return null;
};

const req = async (path, opts = {}) => {
  const headers = { 'Content-Type': 'application/json', ...opts.headers };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const r = await fetch(API + path, { ...opts, headers });
  const data = r.ok ? await r.json().catch(() => ({})) : null;
  if (!r.ok) throw new Error(data?.message || 'Request failed');
  return data;
};

export const auth = {
  login: (email, password) => req('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (email, password, name, role) => req('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, name, role }) }),
};

export const admin = {
  getConfig: () => req('/admin/market/config'),
  patchConfig: (body) => req('/admin/market/config', { method: 'PATCH', body: JSON.stringify(body) }),
  startMarket: () => req('/admin/market/start', { method: 'POST' }),
  pauseMarket: () => req('/admin/market/pause', { method: 'POST' }),
  stopMarket: () => req('/admin/market/stop', { method: 'POST' }),
  getInstruments: () => req('/admin/instruments'),
  addInstrument: (body) => req('/admin/instruments', { method: 'POST', body: JSON.stringify(body) }),
  patchInstrument: (id, body) => req(`/admin/instruments/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  getNews: () => req('/admin/news'),
  addNews: (body) => req('/admin/news', { method: 'POST', body: JSON.stringify(body) }),
  getStats: () => req('/admin/stats'),
  getTraders: () => req('/admin/traders'),
  patchTraderBalance: (id, balance) => req(`/admin/traders/${id}/balance`, { method: 'PATCH', body: JSON.stringify({ balance }) }),
};

export const trader = {
  getInstruments: () => req('/trader/instruments'),
  getOrders: () => req('/trader/orders'),
  placeOrder: (body) => req('/trader/orders', { method: 'POST', body: JSON.stringify(body) }),
  cancelOrder: (id) => req(`/trader/orders/${id}`, { method: 'DELETE' }),
  getPositions: () => req('/trader/positions'),
  getTrades: () => req('/trader/trades'),
  getPortfolio: () => req('/trader/portfolio'),
};
