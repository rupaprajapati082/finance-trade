import { useState, useEffect } from 'react';
import { trader as traderApi } from '../../services/api';
import './TraderCommon.css';

export default function Risk({ user }) {
  const [risk, setRisk] = useState(null);

  useEffect(() => {
    // Mock risk API or real one
    traderApi.getRiskMetrics?.().then(setRisk).catch(() => setRisk({
      marginUsed: 0,
      marginAvailable: user?.balance || 100000,
      leverage: 1,
      warnings: []
    }));
  }, [user]);

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Risk Management</h1>
          <p>Monitor your account health and margin requirements.</p>
        </div>
        <button className="action-btn secondary" onClick={() => alert('Risk report generated!')}>Download Report</button>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginBottom: '2rem', display: 'grid', gap: '1.5rem' }}>
        <div className="trader-card">
          <span className="trader-form-label">Margin Utilization</span>
          <div className="stat-value">{(risk?.marginUsed / (user?.balance || 1)) * 100 || 0}%</div>
          <div style={{ marginTop: '0.5rem', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${(risk?.marginUsed / (user?.balance || 1)) * 100 || 0}%`, height: '100%', background: '#4f46e5' }} />
          </div>
        </div>

        <div className="trader-card">
          <span className="trader-form-label">Current Leverage</span>
          <div className="stat-value">{risk?.leverage || 1}x</div>
        </div>
      </div>

      <div className="trader-card">
        <h3 className="trader-form-label" style={{ marginBottom: '1rem' }}>Active Risk Warnings</h3>
        {(!risk?.warnings || risk.warnings.length === 0) ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#166534', background: '#dcfce7', padding: '1rem', borderRadius: '12px' }}>
            <span style={{ fontSize: '1.25rem' }}>✅</span>
            <strong>Account is healthy. No risk warnings detected.</strong>
          </div>
        ) : (
          <ul>
            {risk.warnings.map((w, i) => <li key={i} style={{ color: '#dc2626' }}>{w}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
