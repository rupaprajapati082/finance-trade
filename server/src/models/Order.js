import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    instrumentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Instrument', required: true },
    symbol: { type: String, required: true },
    side: { type: String, enum: ['buy', 'sell'], required: true },
    type: { type: String, enum: ['limit', 'market', 'stop_loss', 'take_profit'], required: true },
    quantity: { type: Number, required: true, min: 1 },
    filledQuantity: { type: Number, default: 0 },
    price: { type: Number, default: null },
    triggerPrice: { type: Number },
    timeInForce: { type: String, enum: ['GTC', 'IOC', 'FOK'], default: 'GTC' },
    status: { type: String, enum: ['pending', 'partial', 'filled', 'cancelled', 'rejected'], default: 'pending' },
    fee: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
