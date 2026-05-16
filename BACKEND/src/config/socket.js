import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log(`⚡ Connected: ${socket.id}`);

    socket.on("join-room", (roomId) => {
      socket.join(roomId);

      console.log(`Joined room: ${roomId}`);
    });

    socket.on("disconnect", () => {
      console.log(`❌ Disconnected`);
    });
  });

  return io;
};
