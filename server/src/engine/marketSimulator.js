import Instrument from '../models/Instrument.js';
import MarketConfig from '../models/MarketConfig.js';

let simInterval = null;

export const startSimulation = () => {
  if (simInterval) return;
  simInterval = setInterval(async () => {
    try {
      const config = await MarketConfig.findOne().sort({ createdAt: -1 });
      if (config?.status !== 'running') return;
      const instruments = await Instrument.find({ isActive: true });
      const vol = (config?.volatilityMultiplier || 1) * 0.02;
      for (const i of instruments) {
        const change = (Math.random() - 0.5) * vol * i.currentPrice;
        i.currentPrice = Math.max(1, i.currentPrice + change);
        await i.save();
      }
    } catch (e) {
      console.error('Sim error:', e.message);
    }
  }, 2000);
};

export const stopSimulation = () => {
  if (simInterval) {
    clearInterval(simInterval);
    simInterval = null;
  }
};
