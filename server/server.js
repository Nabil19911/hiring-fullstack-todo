import cookieParser from "cookie-parser";
import express, { json, urlencoded } from "express";
import rateLimit from "express-rate-limit";
import createError from "http-errors";
import cors from "cors";

import todoRoutes from "./routes/todos.js";
import connectDB from "./config/database.js";

const app = express();
const PORT = process.env.PORT || 5000;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
});

const corsOptions = {
  origin: "http://localhost:3000",
};

// Middleware
app.use(cors(corsOptions));
app.use(json());
app.use(urlencoded({ extended: false }));
app.use(cookieParser());
app.use(limiter);

// Routes
app.use("/api/todos", todoRoutes);

// Handle 404
app.use((req, res, next) => {
  next(createError(404, "Route not found"));
});

// Error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: err.message || "Internal Server Error",
      status,
    },
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
  connectDB();
});
