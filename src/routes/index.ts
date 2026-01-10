import { Router } from 'express';
import userRoutes from './user.routes';
import config from '../config/env';

const router = Router();

// API version prefix
const apiVersion = config.apiVersion;

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// User routes
router.use(`/api/${apiVersion}/users`, userRoutes);

export default router;
