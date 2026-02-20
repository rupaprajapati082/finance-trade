# Finance Market Simulator - API Documentation

## Admin Panel APIs (require Admin JWT)

### Market Configuration
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/market/config` | Get market config |
| PATCH | `/api/admin/market/config` | Update config (status, volatilityLevel, marketOpen, circuitBreakerActive, spreadControl, priceMovementSpeed) |
| POST | `/api/admin/market/open` | Open market |
| POST | `/api/admin/market/close` | Close market |
| POST | `/api/admin/market/halt` | Circuit breaker - halt |
| POST | `/api/admin/market/resume` | Circuit breaker - resume |

### Trading Pairs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/trading-pairs` | List pairs |
| POST | `/api/admin/trading-pairs` | Create pair (symbol, base, quote, tickSize, lotSize) |
| PATCH | `/api/admin/trading-pairs/:id` | Update pair |

### Volatility & Liquidity
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/liquidity-injections` | List injections |
| POST | `/api/admin/liquidity-injections` | Add fake order (symbol, side, price, quantity) |
| DELETE | `/api/admin/liquidity-injections/:id` | Remove injection |

### Bot Control
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/bots/config` | Get bot config |
| PATCH | `/api/admin/bots/config` | Update (enabled, aggressiveness, volumeLimit, botTypes) |

### News & Events
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/news` | List news |
| POST | `/api/admin/news` | Create (title, type, impactStrength, durationMinutes) |
| POST | `/api/admin/news/:id/trigger` | Trigger news event |

### Margin & Kill Switch
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/margin-rules` | Get rules |
| PATCH | `/api/admin/margin-rules` | Update (initialMarginPercent, maxLeverage, etc.) |
| POST | `/api/admin/kill-switch` | Emergency stop |
| POST | `/api/admin/kill-switch/disable` | Disable kill switch |

### Monitoring
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/order-book/:symbol?` | Live order book |
| GET | `/api/admin/trade-tape` | Trade tape |
| GET | `/api/admin/top-movers` | Gainers/losers |
| GET | `/api/admin/abnormal-activity` | Abnormal activity |

### Logs & Audit
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/logs/orders` | Order logs |
| GET | `/api/admin/logs/trades` | Trade logs |
| GET | `/api/admin/logs/audit` | Admin audit log |
| POST | `/api/admin/replay/snapshot` | Create replay snapshot |
| GET | `/api/admin/replay/snapshots` | List snapshots |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/analytics/volume` | Volume by symbol |
| GET | `/api/admin/analytics/volatility-index` | Volatility index |
| GET | `/api/admin/analytics/liquidity` | Liquidity heatmap data |
| GET | `/api/admin/analytics/health` | Market health |

---

## Trader Panel APIs (require Trader JWT)

### Auth / Wallet / KYC
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/trader/wallet/init` | Initialize wallet |
| GET | `/api/trader/kyc` | Get KYC status |
| PATCH | `/api/trader/kyc` | Update KYC (status) |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/dashboard` | Live prices, bid/ask, market status |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/orders` | My orders |
| POST | `/api/trader/orders` | Place order (symbol, side, type, quantity, price?, triggerPrice?, timeInForce?) |
| PATCH | `/api/trader/orders/:id` | Modify order |
| DELETE | `/api/trader/orders/:id` | Cancel order |

**Order types:** limit, market, stop_loss, take_profit | **Time-in-force:** GTC, IOC, FOK

### Portfolio & Risk
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/positions` | Open positions |
| GET | `/api/trader/portfolio` | Balance, positions, margin |
| GET | `/api/trader/risk` | Margin usage, liquidation price, alerts |

### Market Data
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/candlesticks/:symbol` | OHLC (query: interval, limit) |
| GET | `/api/trader/order-book/:symbol` | Depth |
| GET | `/api/trader/recent-trades/:symbol?` | Recent trades |

### Trade History
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/trades` | My trades |
| GET | `/api/trader/trades/export` | CSV export |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/notifications` | My notifications |
| PATCH | `/api/trader/notifications/:id/read` | Mark read |
| POST | `/api/trader/notifications/read-all` | Mark all read |

### Simulation Modes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trader/simulation/mode` | Current mode |
| PATCH | `/api/trader/simulation/mode` | Set mode (paper/realtime/replay) |
| GET | `/api/trader/simulation/replay-snapshots` | List snapshots |
