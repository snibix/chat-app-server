import cors from "cors";
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes";
import roomRoutes from "./routes/roomRoutes";

export const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", authRoutes);
app.use("/api", roomRoutes);

const PORT = process.env.PORT || 3001;

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("MongoDB connecté ✅");
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur le port ${PORT} ✅`);
    });
  })
  .catch((err) => {
    console.error("Erreur MongoDB :", err);
  });
