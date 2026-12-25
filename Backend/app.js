import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import authRouter from './routes/auth.js';

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend requests (with cookies for the per-user session)
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  }),
);

// Parse JSON requests and the session cookie
app.use(express.json());
app.use(cookieParser());

// Basic API route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'BLACKDREAD API is running.',
    environment: process.env.NODE_ENV,
  });
});

// Sign-in endpoints get a stricter rate limit than the rest of the API
app.use(
  '/api/auth',
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false }),
  authRouter,
);

export default app;
