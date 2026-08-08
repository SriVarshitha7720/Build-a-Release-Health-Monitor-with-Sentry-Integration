import React from 'react';
import ItemManager from './components/ItemManager';
import SentryTester from './components/SentryTester';

export default function App() {
  const currentRelease = import.meta.env.VITE_SENTRY_RELEASE || 'release-health-monitor@1.0.0';

  return (
    <div className="container">
      <header className="app-header">
        <div className="brand">
          <h2 style={{ margin: 0 }}>Release Health Monitor</h2>
          <span className="release-pill">{currentRelease}</span>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          APM & Sentry Error Tracking Dashboard
        </div>
      </header>

      <div className="grid-layout">
        <ItemManager />
        <SentryTester />
      </div>
    </div>
  );
}
