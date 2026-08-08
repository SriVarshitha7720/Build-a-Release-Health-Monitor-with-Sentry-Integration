import React, { useState } from 'react';
import * as Sentry from '@sentry/react';

export default function SentryTester() {
  const [logs, setLogs] = useState([]);

  const addLog = (msg) => {
    setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 4)]);
  };

  // v1.0.0: Unhandled Exception in Frontend
  const triggerFrontendUnhandled = () => {
    addLog('Triggering Unhandled Exception in Frontend...');
    // This will cause an unhandled exception uncaught in component tree
    throw new Error('Intentional Unhandled Exception in Frontend (Release v1.0.0)!');
  };

  // v1.1.0: Handled Error in Frontend reported via Sentry.captureException
  const triggerFrontendHandled = () => {
    try {
      addLog('Triggering Handled Error in Frontend...');
      throw new Error('Intentional Handled Error captured via Sentry.captureException (Release v1.1.0)!');
    } catch (err) {
      console.error('Caught error, sending to Sentry:', err);
      Sentry.captureException(err);
      addLog('Captured handled exception with Sentry.captureException()');
    }
  };

  // v1.0.0: Unhandled Async Rejection in Backend API
  const triggerBackendAsyncRejection = async () => {
    try {
      addLog('Calling /api/error/unhandled-rejection...');
      const res = await fetch('/api/error/unhandled-rejection');
      const data = await res.json();
      addLog(`Backend Response: ${JSON.stringify(data)}`);
    } catch (err) {
      addLog(`Backend error triggered: ${err.message}`);
    }
  };

  // v1.1.0: Handled Backend Error
  const triggerBackendHandled = async () => {
    try {
      addLog('Calling /api/error/handled...');
      const res = await fetch('/api/error/handled');
      const data = await res.json();
      addLog(`Backend Handled Response: ${JSON.stringify(data)}`);
    } catch (err) {
      addLog(`Backend handled error: ${err.message}`);
    }
  };

  return (
    <div className="card">
      <h3 className="card-title">Sentry Error Simulator Panel</h3>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
        Simulate frontend and backend errors across Sentry releases (v1.0.0, v1.1.0, v1.1.1).
      </p>

      <div className="test-btn-group">
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-red)' }}>Release v1.0.0 Anti-Patterns:</span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
            <button className="btn-danger" onClick={triggerFrontendUnhandled}>
              Trigger Frontend Unhandled Exception
            </button>
            <button className="btn-warning" onClick={triggerBackendAsyncRejection}>
              Trigger Backend Async Rejection
            </button>
          </div>
        </div>

        <div style={{ marginTop: '12px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-blue)' }}>Release v1.1.0 Handled Error:</span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
            <button className="btn-secondary" style={{ borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)' }} onClick={triggerFrontendHandled}>
              Trigger Frontend Handled Error
            </button>
            <button className="btn-secondary" onClick={triggerBackendHandled}>
              Trigger Backend Handled Error
            </button>
          </div>
        </div>
      </div>

      {logs.length > 0 && (
        <div style={{ marginTop: '18px', background: 'var(--bg-primary)', padding: '10px', borderRadius: '6px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Console Output Log:</span>
          <ul style={{ margin: '6px 0 0 0', paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--accent-purple)' }}>
            {logs.map((log, idx) => (
              <li key={idx}>{log}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
