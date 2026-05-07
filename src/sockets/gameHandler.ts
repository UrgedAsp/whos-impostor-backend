import { Server, Socket } from "socket.io";

export function registerGameHandlers(io: Server, socket: Socket) {
  const startGame = async (roomId: string) => {
    const sockets = await io.in(roomId).fetchSockets();
    console.log("sockets conectados: ", sockets);
  };

  socket.on("game_start", startGame);
}
