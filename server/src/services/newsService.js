import NewsEvent from '../models/NewsEvent.js';

export const listNews = async (limit = 50) => {
  return NewsEvent.find().sort({ createdAt: -1 }).limit(limit);
};

export const createNews = async (data) => {
  return NewsEvent.create(data);
};

export const triggerNews = async (id) => {
  return NewsEvent.findByIdAndUpdate(id, { triggeredAt: new Date(), isActive: true }, { new: true });
};
