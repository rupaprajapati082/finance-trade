import mongoose from 'mongoose';

const marketConfigSchema = new mongoose.Schema(
  {
    status: { type: String, enum: ['running', 'paused', 'stopped', 'halted'], default: 'stopped' },
    marketOpen: { type: Boolean, default: false },
    circuitBreakerActive: { type: Boolean, default: false },
    volatilityLevel: { type: String, enum: ['low', 'medium', 'high', 'extreme'], default: 'medium' },
    volatilityMultiplier: { type: Number, default: 1 },
    liquidityMultiplier: { type: Number, default: 1 },
    spreadControl: { type: Number, default: 0.001 },
    priceMovementSpeed: { type: Number, default: 1 },
    agentCount: { type: Number, default: 5 },
    lastUpdated: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('MarketConfig', marketConfigSchema);
