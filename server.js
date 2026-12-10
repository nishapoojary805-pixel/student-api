require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Student Management API"
    });
});

// Health route
app.get("/health", (req, res) => {
    res.json({
        success: true,
        status: "Server is running"
    });
});

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Student routes
app.use("/api/students", require("./routes/studentRoutes"));

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: "Something went wrong"
    });
});

// Server and MongoDB connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
    }
}
startServer();