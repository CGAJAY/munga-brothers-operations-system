import type { Server as HttpServer } from "node:http";

import { Server } from "socket.io";

import { env } from "@/constants/env.schema.js";

let io: Server | undefined;

// Attaches Socket.IO to the given HTTP server. No domain events are emitted
// yet - this is scaffolding for future live delivery/driver status push
// (e.g. DeliveryService emitting "delivery:statusChanged" via getIO()).
export const initSocket = (httpServer: HttpServer): Server => {
  io = new Server(httpServer, {
    cors: {
      origin: env.CLIENT_ORIGIN,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const getIO = (): Server => {
  if (!io) {
    throw new Error("Socket.IO has not been initialized yet - call initSocket() first");
  }
  return io;
};
