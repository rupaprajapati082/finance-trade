import mongoose from 'mongoose';

const candlestickSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    interval: { type: String, enum: ['1m', '5m', '15m', '1h', '4h', '1d'], default: '1h' },
    open: { type: Number, required: true },
    high: { type: Number, required: true },
    low: { type: Number, required: true },
    close: { type: Number, required: true },
    volume: { type: Number, default: 0 },
    timestamp: { type: Date, required: true },
  },
  { timestamps: true }
);

candlestickSchema.index({ symbol: 1, interval: 1, timestamp: -1 });

export default mongoose.model('Candlestick', candlestickSchema);
