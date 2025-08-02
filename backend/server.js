const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // DB connection file

// Load environment variables
dotenv.config();
console.log("Loaded JWT_SECRET:", process.env.JWT_SECRET); 

// Import Routes
const authRoutes = require('./routes/authroute');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB(); // Uses config/db.js

// Routes
app.use('/api/auth', authRoutes); // Now available at /api/auth/register or /api/auth/login

// Health Check Route
app.get('/', (req, res) => {
  res.send('🚀 SaaS Gym Management Backend is Running!');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
