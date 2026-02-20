# Finance Market Simulator

Admin Panel (Market Control) + Trader Panel (Buy/Sell) with MongoDB.

## MongoDB Setup

1. Install MongoDB locally or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Update `server/.env` if needed:
   ```
   MONGODB_URI=mongodb://localhost:27017/finance_market
   ```

## Quick Start

### Server
```bash
cd finance/server
npm install
npm run seed    # Creates admin, trader, instruments, market config
npm start
```

### Client
```bash
cd finance/client
npm install
npm run dev
```

## Login Credentials (after seed)
- **Admin:** admin@market.com / admin123
- **Trader:** trader@test.com / trader123

## MongoDB Collections (Tables)

| Collection      | Description                          |
|-----------------|--------------------------------------|
| users           | Traders, admins, market maker        |
| instruments     | Symbols (AAPL, GOOGL, etc.)          |
| orders          | Buy/sell orders                      |
| trades          | Executed trades                      |
| positions       | User holdings per symbol             |
| marketconfigs   | Market status, volatility, liquidity |
| newsevents      | News events for simulation           |

## Admin Panel Features
- **Dashboard** – Stats (traders, instruments, orders, trades, market status)
- **Market Control** – Start / Pause / Stop, volatility, liquidity, agents
- **Instruments** – Add symbols, view/edit
- **News Events** – Add news (positive/negative/neutral)
- **Traders** – List traders, set balance

## Trader Panel Features
- **Trade** – Buy/Sell, Market/Limit orders
- **Portfolio** – Balance, positions, P&L
- **Orders** – Order history, cancel pending
- **Trade History** – Executed trades

## API Proxy
Client proxies `/api` to `http://localhost:5000` (Vite config).
