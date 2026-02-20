import mongoose from 'mongoose';

const marginRulesSchema = new mongoose.Schema(
  {
    initialMarginPercent: { type: Number, default: 20 },
    maintenanceMarginPercent: { type: Number, default: 10 },
    maxLeverage: { type: Number, default: 10 },
    liquidationThreshold: { type: Number, default: 90 },
    killSwitchActive: { type: Boolean, default: false },
    killSwitchReason: { type: String },
    lastUpdated: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('MarginRules', marginRulesSchema);
