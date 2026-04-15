import cors from "cors";
import express from "express";

export const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Serveur lancer sur le port ${PORT}`);
});
