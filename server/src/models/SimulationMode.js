import mongoose from 'mongoose';

const simulationModeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    mode: { type: String, enum: ['paper', 'realtime', 'replay'], default: 'paper' },
    replaySnapshotId: { type: mongoose.Schema.Types.ObjectId, ref: 'ReplaySnapshot' },
  },
  { timestamps: true }
);

simulationModeSchema.index({ userId: 1 }, { unique: true });

export default mongoose.model('SimulationMode', simulationModeSchema);
