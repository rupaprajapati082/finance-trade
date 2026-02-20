import MarginRules from '../models/MarginRules.js';
import Position from '../models/Position.js';
import User from '../models/User.js';

export const getMarginRules = async () => {
  let rules = await MarginRules.findOne().sort({ createdAt: -1 });
  if (!rules) rules = await MarginRules.create({});
  return rules;
};

export const checkLiquidation = async (userId) => {
  const rules = await getMarginRules();
  if (rules.killSwitchActive) return { halted: true };
  const user = await User.findById(userId);
  const positions = await Position.find({ userId }).populate('instrumentId', 'currentPrice');
  const totalEquity = (user?.balance || 0) + positions.reduce((s, p) => s + (p.quantity * (p.instrumentId?.currentPrice || p.avgCost)), 0);
  const marginUsed = positions.reduce((s, p) => s + (p.marginUsed || 0), 0);
  const marginPercent = totalEquity > 0 ? (marginUsed / totalEquity) * 100 : 0;
  return {
    marginUsed,
    marginPercent,
    liquidationImminent: marginPercent >= (rules.liquidationThreshold || 90),
  };
};
