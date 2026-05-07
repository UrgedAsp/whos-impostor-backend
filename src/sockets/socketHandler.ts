import { Server, Socket } from "socket.io";
import { registerGameHandlers } from "./gameHandler";

export const userSockets = new Map<string, string>();

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket: Socket) => {
    console.log("Usuario conectado:", socket.id);

    // Registrar usuario
    socket.on("register_user", (userId: string) => {
      userSockets.set(String(userId), socket.id);
    });

    // Unirse a una sala
    socket.on("join_room", (roomName: string) => {
      socket.join(roomName);
    });

    // Crear una sala
    socket.on("create_room", () => {
      const roomName = Math.random().toString(36).substring(2, 8).toUpperCase();
      socket.join(roomName);
    });

    // Compartir instancia del socket a gameHandler.ts
    registerGameHandlers(io, socket);

    // Desconexión
    socket.on("disconnect", () => {
      for (const [uid, sid] of userSockets.entries()) {
        if (sid === socket.id) {
          userSockets.delete(uid);
          break;
        }
      }
    });
  });
}
