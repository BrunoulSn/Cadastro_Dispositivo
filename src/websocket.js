import { Server } from "socket.io";

let io;

export function initWebSocket(server) {
  io = new Server(server, {
    cors: { origin: "*" },
  });
  return io;
}

export const setupWebsocket = (server) => {
  io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    console.log("Cliente conectado:", socket.id);
  });

  return io;
};

export const emitEvent = (event, data) => {
  if (!io || typeof io.emit !== "function") return;
  io.emit(event, data);
};

export const getIO = () => {
  // safe no-op when io is not initialized (prevents tests failing with undefined)
  if (!io) return { emit: () => {}, on: () => {} };
  return io;
};

export { io };
