import http from "http";
import { Server } from "socket.io";
import app from "./app.js";

const server = http.createServer(app);
export const io = new Server(server, {
  cors: { origin: "*" }
});

server.listen(3000, () => console.log("API rodando na porta 3000"));
