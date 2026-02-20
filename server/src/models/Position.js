import mongoose from 'mongoose';

const positionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    instrumentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Instrument', required: true },
    symbol: { type: String, required: true },
    quantity: { type: Number, default: 0 },
    avgCost: { type: Number, default: 0 },
    leverage: { type: Number, default: 1 },
    marginUsed: { type: Number, default: 0 },
    liquidationPrice: { type: Number },
  },
  { timestamps: true }
);

positionSchema.index({ userId: 1, symbol: 1 }, { unique: true });

export default mongoose.model('Position', positionSchema);
