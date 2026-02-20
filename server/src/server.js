import 'dotenv/config';
import http from 'http';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { setupMarketSocket } from './sockets/marketSocket.js';

import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import traderRoutes from './routes/traderRoutes.js';
import marketRoutes from './routes/marketRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

await connectDB();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/trader', traderRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/trader', orderRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok', db: 'connected' }));

setupMarketSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
