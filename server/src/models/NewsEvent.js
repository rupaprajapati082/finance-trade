import mongoose from 'mongoose';

const newsEventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    type: { type: String, enum: ['positive', 'negative', 'neutral', 'crash', 'pump', 'regulatory'], default: 'neutral' },
    symbol: { type: String },
    impact: { type: Number, default: 0 },
    impactStrength: { type: Number, default: 0.5, min: 0, max: 1 },
    durationMinutes: { type: Number, default: 60 },
    isActive: { type: Boolean, default: true },
    triggeredAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('NewsEvent', newsEventSchema);
