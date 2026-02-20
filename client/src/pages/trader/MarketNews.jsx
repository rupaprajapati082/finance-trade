import { useState, useEffect } from 'react';
import { trader as traderApi } from '../../services/api';
import './TraderCommon.css';

export default function MarketNews() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    traderApi.getNews?.().then(setNews).catch(() => setNews([]));
  }, []);

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Market News</h1>
          <p>Stay updated with the latest financial events.</p>
        </div>
      </div>

      <div className="news-feed" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {news.length === 0 ? (
          <div className="trader-card" style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
            No news news available.
          </div>
        ) : (
          news.map((item, i) => (
            <div key={i} className="trader-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge warning">{item.category || 'General'}</span>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{new Date(item.timestamp).toLocaleString()}</span>
              </div>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#1e293b' }}>{item.headline}</h3>
              <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{item.summary}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
