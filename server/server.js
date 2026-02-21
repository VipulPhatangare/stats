require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/authRoutes');
const fitnessRoutes = require('./routes/fitnessRoutes');

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/auth', authRoutes);
app.use('/api', fitnessRoutes);

// Direct callback route to match Google Console redirect URI
const { googleCallback } = require('./controllers/authController');
app.get('/callback', googleCallback);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Fitness Tracker API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`\n💡 Tip: If you see "No data available" messages:`);
  console.log(`   1. Install Google Fit app on your phone`);
  console.log(`   2. Sign in with your test user email`);
  console.log(`   3. Walk around to generate step data`);
  console.log(`   4. Wait 2-3 minutes for sync`);
  console.log(`   5. Refresh your dashboard\n`);
});
