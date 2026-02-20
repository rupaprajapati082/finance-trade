import mongoose from 'mongoose';

const tradingPairSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true, unique: true, uppercase: true },
    base: { type: String, required: true },
    quote: { type: String, required: true },
    tickSize: { type: Number, required: true, default: 0.01 },
    lotSize: { type: Number, required: true, default: 1 },
    status: { type: String, enum: ['open', 'closed', 'halted'], default: 'closed' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('TradingPair', tradingPairSchema);
