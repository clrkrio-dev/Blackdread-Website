import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend requests
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON requests
app.use(express.json());

// Basic API route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BLACKDREAD API is running.",
    environment: process.env.NODE_ENV,
  });
});

export default app;
