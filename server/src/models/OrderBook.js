import mongoose from 'mongoose';

const orderBookEntrySchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true },
    side: { type: String, enum: ['buy', 'sell'], required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

orderBookEntrySchema.index({ symbol: 1, side: 1, price: 1 });

export default mongoose.model('OrderBook', orderBookEntrySchema);
