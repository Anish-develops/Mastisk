import express from "express";
import cors from "cors";
import morgan from "morgan";
import "dotenv/config";

// Import routes
// import authRoutes from './routes/auth.js';
import userRoutes from "./routes/userRoutes.js";

// Import middleware
import { errorHandler } from "./middlewares/errorHandler.js";

// Initialize express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "*",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        credentials: true,
    })
);

// Logging middleware
app.use(morgan("dev"));

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is running",
        timestamp: new Date(),
    });
});

// API routes
// app.use('/api/auth', authRoutes);
app.use("/api/users", userRoutes);

// 404 handler
app.use("*", (req, res) => {
    res.status(404).json({
        status: "error",
        message: `Route ${req.originalUrl} not found`,
    });
});

// Error handling middleware
app.use(errorHandler);

export default app;
