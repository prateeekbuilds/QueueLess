import { NODE_ENV, isProduction, corsOriginCallback } from './config/env.js';
import express from 'express';
import helmet from 'helmet';
import prisma from './utils/prisma.js';
import http from 'http';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

import { initializeSocket } from './socket/index.js';
import authRoutes from './routes/auth.routes.js';
import businessRoutes from './routes/business.routes.js';
import queueRoutes from './routes/queue.routes.js';
import entryRoutes from './routes/entry.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import errorHandler from './middleware/errorHandler.js';
import AppError from './utils/AppError.js';

const app = express();
const httpServer = http.createServer(app);

// Behind Render/Railway/Fly/Vercel proxies the real client IP is in X-Forwarded-For.
// Without this, every user shares the proxy's IP and hits the same rate-limit bucket.
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(helmet());

// Initialize Socket.io
initializeSocket(httpServer);

// CORS: only the origins listed in CLIENT_URL (comma-separated, supports https://*.vercel.app)
app.use(
  cors({
    origin: corsOriginCallback,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Global Rate Limiter
const globalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later',
  },
});
app.use('/api', globalLimiter);

// Body parsing
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      success: true,
      message: 'QueueLess API is healthy and connected',
      database: 'up',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'API is running but the database is unreachable',
      database: 'down',
      timestamp: new Date().toISOString(),
    });
  }
});

// Root welcome endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'QueueLess API Service is running',
    health: '/api/health',
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/businesses', businessRoutes);
app.use('/api/queues', queueRoutes);
app.use('/api', entryRoutes);
app.use('/api/analytics', analyticsRoutes);

// 404 Handler
app.all('*', (req, res, next) => {
  next(AppError.notFound(`Cannot find ${req.method} ${req.originalUrl} on this server`));
});

// Global Error Handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3001;
if (NODE_ENV !== 'test') {
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 QueueLess Server running on port ${PORT}`);
    console.log(`📡 Socket.io ready for real-time connections`);
    if (!isProduction) console.log(`🌐 API Base URL: http://localhost:${PORT}/api`);
  });
}

export { app, httpServer };
export default app;
