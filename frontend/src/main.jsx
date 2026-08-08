import React from 'react';
import ReactDOM from 'react-dom/client';
import * as Sentry from '@sentry/react';
import App from './App';
import './index.css';

const sentryDsn = import.meta.env.VITE_SENTRY_DSN;
const releaseVersion = import.meta.env.VITE_SENTRY_RELEASE || 'release-health-monitor@1.0.0';

if (sentryDsn && sentryDsn !== 'https://examplePublicKey@o0.ingest.sentry.io/0') {
  Sentry.init({
    dsn: sentryDsn,
    release: releaseVersion,
    environment: 'development',
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration({
        maskAllText: false,
        blockAllMedia: false,
      }),
    ],
    // Session tracking & performance monitoring metrics
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 1.0,
    replaysOnErrorSampleRate: 1.0,
    autoSessionTracking: true,
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
