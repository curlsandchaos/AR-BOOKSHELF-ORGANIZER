require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const helmet   = require('helmet');
const morgan   = require('morgan');
const rateLimit = require('express-rate-limit');

const scanRoutes  = require('./routes/scan');
const bookRoutes  = require('./routes/books');
const userRoutes  = require('./routes/users');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: '*' }));   // restrict in production
app.use(morgan('dev'));
app.use(express.json());

app.use(
  rateLimit({ windowMs: 60_000, max: 60, message: 'Too many requests.' })
);

// ── Routes ──────────────────────────────────────────────────
app.use('/api/scan',  scanRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// ── Global error handler ────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status ?? 500).json({ error: err.message });
});

app.listen(PORT, () =>
  console.log(`🚀 Backend running on http://localhost:${PORT}`)
);
