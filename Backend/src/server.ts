import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes';
import tasksRoutes from './routes/tasks.routes';
import usersRoutes from './routes/users.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/taskflow';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date() }));

app.use('/api/auth', authRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/users', usersRoutes);

const MAX_RETRIES = 5;
let retryCount = 0;

const connectWithRetry = () => {
  console.log('🔌 Attempting to connect to MongoDB Atlas...');
  
  mongoose.connect(MONGO, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 30000,
  })
  .then(() => {
    console.log('✅ Successfully connected to MongoDB Atlas');
    // Start the server only after successful database connection
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`🌐 CORS configured for: ${CORS_ORIGIN}`);
    });
  })
  .catch(err => {
    retryCount++;
    const retryDelay = 5000; // 5 seconds
    
    if (retryCount < MAX_RETRIES) {
      console.error(`❌ MongoDB Atlas connection error (Attempt ${retryCount}/${MAX_RETRIES}):`, err.message);
      console.log(`⏳ Retrying in ${retryDelay/1000} seconds...`);
      setTimeout(connectWithRetry, retryDelay);
    } else {
      console.error('❌ Max retries reached. Could not connect to MongoDB Atlas');
      console.error('Please check your MongoDB Atlas connection string and network settings');
      process.exit(1);
    }
  });
};

// Handle MongoDB connection events
mongoose.connection.on('connected', () => {
  console.log('📊 MongoDB connection established');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('ℹ️  MongoDB disconnected');
  // Optionally attempt to reconnect
  if (retryCount < MAX_RETRIES) {
    console.log('Attempting to reconnect to MongoDB...');
    connectWithRetry();
  }
});

// Initial connection
connectWithRetry();
