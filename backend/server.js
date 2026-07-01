const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const noticeRoutes = require('./routes/notices');
const broadcastRoutes = require('./routes/broadcasts');
const settingsRoutes = require('./routes/settings');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/broadcasts', broadcastRoutes);
app.use('/api/settings', settingsRoutes);

// Simple health check route
app.get('/', (req, res) => {
  res.send('Smart Online Notice Board API is running');
});

// For demonstration, we will use a local MongoDB if no URI is provided
// In a real app, this should be an Atlas connection string in .env
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/noticeboard';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
