const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.js');

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Allows us to accept JSON data in the body
app.use(cors()); // Allows frontend to call backend

const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');

// ... (after app.use(cors()))

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
// Simple Route to verify server is running
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));