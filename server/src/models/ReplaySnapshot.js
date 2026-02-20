import mongoose from 'mongoose';

const replaySnapshotSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    snapshotData: { type: mongoose.Schema.Types.Mixed },
    marketState: { type: mongoose.Schema.Types.Mixed },
    startTime: { type: Date },
    endTime: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('ReplaySnapshot', replaySnapshotSchema);
