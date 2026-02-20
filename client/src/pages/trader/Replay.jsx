import { useState, useEffect } from 'react';
import { trader as traderApi } from '../../services/api';
import './TraderCommon.css';

export default function Replay() {
  const [snapshots, setSnapshots] = useState([]);
  const [mode, setMode] = useState(null);

  useEffect(() => {
    traderApi.getReplaySnapshots?.().then(setSnapshots).catch(() => setSnapshots([]));
    traderApi.getSimulationMode?.().then((m) => setMode(m?.mode || 'live'));
  }, []);

  const setReplay = (id) => {
    traderApi.patchSimulationMode?.({ mode: 'replay', replaySnapshotId: id }).then((m) => {
      setMode(m?.mode || 'replay');
      alert('Replay mode activated!');
    });
  };

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Simulation Replay</h1>
          <p>Replay historical market data to test your strategies.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="trader-form-label" style={{ margin: 0 }}>Current Mode:</span>
          <span className={`badge ${mode === 'replay' ? 'warning' : 'success'}`}>
            {mode?.toUpperCase() || 'LIVE'}
          </span>
        </div>
      </div>

      <div className="trader-card">
        <h3 className="trader-form-label" style={{ marginBottom: '1.5rem' }}>Available Snapshots</h3>
        {snapshots.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            No replay snapshots available.
          </div>
        ) : (
          <div className="trader-table-container">
            <table className="trader-table">
              <thead>
                <tr>
                  <th>Snapshot Name</th>
                  <th>Date</th>
                  <th>Duration</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {snapshots.map((s) => (
                  <tr key={s._id}>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                    <td>{s.duration || 'N/A'}</td>
                    <td>
                      <button className="action-btn primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} onClick={() => setReplay(s._id)}>
                        Load Replay
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
