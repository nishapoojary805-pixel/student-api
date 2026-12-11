require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Health check
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'CampusConnect API is running'
    });
});

// Authentication routes
app.use('/api/auth', require('./routes/authRoutes'));

// Student routes
app.use('/api/students', require('./routes/studentRoutes'));

// Attendance routes
app.use('/api/attendance', require('./routes/attendanceRoutes'));

// Marks routes
app.use('/api/marks', require('./routes/marksRoutes'));

// Server port
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully');

        app.listen(PORT, () => {
            console.log(`CampusConnect running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log('MongoDB Connection Error:', error.message);
    });