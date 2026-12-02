import { createServer } from "node:http";

import { app } from "@/app.js";
import { env } from "@/constants/index.js";
import { connectDB } from "@/db/index.js";
import { initSocket } from "@/socket/index.js";

// Socket.IO needs the underlying HTTP server (not just the Express app) to
// attach to, so it can handle WebSocket upgrades on the same port.
const httpServer = createServer(app);
initSocket(httpServer);

const start = async (): Promise<void> => {
  await connectDB();

  httpServer.listen(env.PORT, () => {
    console.log(`Server listening on port ${env.PORT}`);
  });
};

start().catch((err: unknown) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
