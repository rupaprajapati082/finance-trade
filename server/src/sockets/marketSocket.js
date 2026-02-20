import { Server } from 'socket.io';
import Instrument from '../models/Instrument.js';
import Trade from '../models/Trade.js';

export const setupMarketSocket = (httpServer) => {
  const io = new Server(httpServer, { cors: { origin: '*' } });

  io.on('connection', (socket) => {
    socket.on('subscribe:symbol', (symbol) => {
      socket.join(`symbol:${symbol}`);
    });
    socket.on('unsubscribe:symbol', (symbol) => {
      socket.leave(`symbol:${symbol}`);
    });
  });

  const broadcastPrice = async (symbol, price) => {
    io.to(`symbol:${symbol}`).emit('price', { symbol, price });
    io.emit('price:all', { symbol, price });
  };

  const broadcastTrade = (trade) => {
    io.to(`symbol:${trade.symbol}`).emit('trade', trade);
    io.emit('trade:all', trade);
  };

  return { io, broadcastPrice, broadcastTrade };
};
