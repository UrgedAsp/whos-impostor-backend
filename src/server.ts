import { createServer } from "http";
import { Server } from "socket.io";
import app from "./app";
import { registerSocketHandlers } from "./sockets/socketHandler";

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    credentials: true,
  },
});

registerSocketHandlers(io);

export { io };

const PORT = Number(process.env.PORT || 4000);
const HOST = "0.0.0.0";

server.listen(PORT, () => console.log(`Servidor corriendo en ${HOST}:${PORT}`));
