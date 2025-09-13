import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import { ClerkExpressWithAuth } from '@clerk/clerk-sdk-node';

// Import routes
import indexRouter from './routes/index.js';
import webhookRouter from './routes/webhook.js';

// Import middleware
import { errorHandler } from './middleware/errorHandler.js';
import { attachUser } from './middleware/clerkAuth.js';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(ClerkExpressWithAuth());
app.use(attachUser);

// Parse JSON payloads
app.use((req, res, next) => {
  if (req.path === '/api/webhooks/clerk') {
    next();
  } else {
    express.json()(req, res, next);
  }
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('MongoDB connection error:', error));

// Routes
app.use('/api', indexRouter);
app.use('/api/webhooks', webhookRouter);

// Error handling middleware
app.use(errorHandler);

// Handle 404 routes
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});