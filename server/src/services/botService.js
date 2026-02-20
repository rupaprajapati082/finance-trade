import BotConfig from '../models/BotConfig.js';

export const getBotConfig = async () => {
  let config = await BotConfig.findOne().sort({ createdAt: -1 });
  if (!config) config = await BotConfig.create({});
  return config;
};

export const updateBotConfig = async (updates) => {
  const config = await getBotConfig();
  Object.assign(config, updates);
  config.lastUpdated = new Date();
  await config.save();
  return config;
};
