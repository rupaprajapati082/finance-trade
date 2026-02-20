import mongoose from 'mongoose';

const botConfigSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: false },
    botTypes: {
      marketMaker: { enabled: { type: Boolean, default: false } },
      momentumTrader: { enabled: { type: Boolean, default: false } },
      noiseTrader: { enabled: { type: Boolean, default: false } },
    },
    aggressiveness: { type: Number, default: 0.5, min: 0, max: 1 },
    volumeLimit: { type: Number, default: 10000 },
    volumeLimitPerOrder: { type: Number, default: 1000 },
    lastUpdated: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('BotConfig', botConfigSchema);
