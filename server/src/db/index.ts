import mongoose from "mongoose";
import { env } from "@/constants/env.schema.js";

// Log connection problems that happen after the initial connect (e.g. the
// connection drops later while the server is running).
mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

export const connectDB = async (): Promise<void> => {
  await mongoose.connect(env.MONGODB_URI);
  console.log("Connected to MongoDB");
};
