const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:5000';

let ws = null;

export const connectSocket = (onMessage) => {
  try {
    ws = new WebSocket(WS_URL);
    ws.onmessage = (e) => onMessage?.(JSON.parse(e.data));
  } catch (e) {
    console.warn('WebSocket not available');
  }
  return ws;
};

export const disconnectSocket = () => {
  if (ws) ws.close();
  ws = null;
};
