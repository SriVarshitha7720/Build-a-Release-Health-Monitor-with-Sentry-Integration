import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import * as Sentry from '@sentry/node';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Sentry SDK
if (process.env.SENTRY_DSN && process.env.SENTRY_DSN !== 'https://examplePublicKey@o0.ingest.sentry.io/0') {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    release: process.env.SENTRY_RELEASE || 'release-health-monitor@1.0.0',
    environment: process.env.NODE_ENV || 'development',
    tracesSampleRate: 1.0,
  });
}

app.use(cors());
app.use(express.json());

// In-Memory Database for Items
let items = [
  { id: '1', title: 'System Architecture Document', description: 'Complete architecture diagram for Release Health Monitor', status: 'Completed', createdAt: new Date().toISOString() },
  { id: '2', title: 'Sentry SDK Integration', description: 'Configure Sentry React and Node SDKs with release tracking', status: 'In Progress', createdAt: new Date().toISOString() },
  { id: '3', title: 'Source Map Automation', description: 'Automate sentry-cli release creation and source map uploads', status: 'Pending', createdAt: new Date().toISOString() }
];

// --- CRUD Endpoints ---

// GET /api/items - Fetches all items
app.get('/api/items', (req, res) => {
  res.status(200).json(items);
});

// GET /api/items/:id - Fetches a single item by ID
app.get('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.status(200).json(item);
});

// POST /api/items - Creates a new item
app.post('/api/items', (req, res) => {
  const { title, description, status } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newItem = {
    id: Date.now().toString(),
    title,
    description: description || '',
    status: status || 'Pending',
    createdAt: new Date().toISOString()
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT /api/items/:id - Updates an item by ID
app.put('/api/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const { title, description, status } = req.body;
  items[index] = {
    ...items[index],
    ...(title !== undefined && { title }),
    ...(description !== undefined && { description }),
    ...(status !== undefined && { status }),
    updatedAt: new Date().toISOString()
  };
  res.status(200).json(items[index]);
});

// DELETE /api/items/:id - Deletes an item by ID
app.delete('/api/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  items.splice(index, 1);
  res.status(204).send();
});

// --- Sentry Simulated Error Endpoints ---

// Simulated Unhandled Async Rejection
app.get('/api/error/unhandled-rejection', (req, res, next) => {
  console.log('Simulating Unhandled Async Rejection in Backend...');
  Promise.reject(new Error('Intentional Async Rejection in Backend API!'));
  res.status(500).json({ message: 'Triggered unhandled async rejection' });
});

// Simulated Handled Exception
app.get('/api/error/handled', (req, res) => {
  try {
    throw new Error('Intentional Handled Backend Error for Sentry');
  } catch (error) {
    console.error('Caught backend error, capturing in Sentry:', error);
    Sentry.captureException(error);
    res.status(500).json({ error: error.message, captured: true });
  }
});

// Sentry Error Handler setup
if (Sentry.setupExpressErrorHandler) {
  Sentry.setupExpressErrorHandler(app);
}

// Fallback error middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Backend Server running on port ${PORT}`);
});
