import { app } from "@/app.js";

// Imports the Express app export directly (not src/index.ts, which also
// calls connectDB()/httpServer.listen() - tests manage their own in-memory
// Mongo connection via tests/setup.ts and never need the app to listen).
export const buildTestApp = () => app;
