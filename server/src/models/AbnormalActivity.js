import mongoose from 'mongoose';

const abnormalActivitySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    symbol: { type: String },
    type: { type: String, enum: ['spike', 'wash_trade', 'manipulation', 'unusual_volume'] },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
    details: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

abnormalActivitySchema.index({ createdAt: -1 });

export default mongoose.model('AbnormalActivity', abnormalActivitySchema);
