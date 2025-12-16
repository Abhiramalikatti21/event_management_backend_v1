const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routes
// (We are linking the file we saw in your screenshot)
const eventRoutes = require('./routes/eventRoutes');
const authRoutes = require('./routes/authRoutes'); // Since I saw this in your image, let's include it!

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Route Middlewares
app.use('/api/events', eventRoutes);
app.use('/api/auth', authRoutes); // Setting up the auth route too

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.log('❌ DB Connection Error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});