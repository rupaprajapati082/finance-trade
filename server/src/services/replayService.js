import ReplaySnapshot from '../models/ReplaySnapshot.js';
import Instrument from '../models/Instrument.js';
import MarketConfig from '../models/MarketConfig.js';

export const createSnapshot = async (name, description) => {
  const instruments = await Instrument.find();
  const config = await MarketConfig.findOne().sort({ createdAt: -1 });
  return ReplaySnapshot.create({
    name: name || `Snapshot ${new Date().toISOString()}`,
    description,
    snapshotData: { instruments, config },
    startTime: new Date(),
  });
};

export const listSnapshots = async () => {
  return ReplaySnapshot.find().sort({ createdAt: -1 });
};
