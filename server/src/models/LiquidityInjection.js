import mongoose from 'mongoose';

const liquidityInjectionSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    side: { type: String, enum: ['buy', 'sell'], required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('LiquidityInjection', liquidityInjectionSchema);
