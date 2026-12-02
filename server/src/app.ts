import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { StatusCodes } from "http-status-codes";

import { API_PREFIX, APP_NAME, env } from "@/constants/index.js";
import { NotFoundError } from "@/errors/index.js";
import { errorHandler } from "@/middleware/index.js";
import { router } from "@/routes/index.js";

export const app = express();

// Security headers
app.use(helmet());

// Enable CORS
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  })
);

// Parse cookies
app.use(cookieParser());

// Compress responses
app.use(compression());

// HTTP request logger
app.use(morgan("dev"));

// Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route for testing
app.get("/", (_req, res) => {
  res.status(StatusCodes.OK).json({ message: `${APP_NAME} API is running` });
});

app.use(API_PREFIX, router);

// Handle 404 for undefined routes
app.use((req, _res, next) => {
  next(new NotFoundError(`Route not found: ${req.method} ${req.originalUrl}`));
});

// Global error handler - must be last
app.use(errorHandler);
