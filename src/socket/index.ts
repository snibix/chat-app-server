import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { Message } from "../models/Message";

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

    socket.on("joinRoom", (roomId: string) => {
      socket.join(roomId);
      console.log(`User ${socket.id} a rejoint la room ${roomId}`);
    });

    socket.on(
      "sendMessage",
      async (data: { roomId: string; content: string; userId: string }) => {
        try {
          const message = await Message.create({
            content: data.content,
            user: data.userId,
            roomId: data.roomId,
          });
          const populatedMessage = await message.populate(
            "user",
            "name avatar",
          );
          socket.to(data.roomId).emit("newMessage", populatedMessage);
        } catch (error) {
          console.log("Erreur message");
        }
      },
    );
  });
};
