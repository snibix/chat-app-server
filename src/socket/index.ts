import { Server as HttpServer } from "http";
import { Server } from "socket.io";

export const initSocket = (server: HttpServer) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`User connecté : ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`User déconnecté : ${socket.id}`);
    });
  });
};
