import { Request, Response } from "express";
import { Message } from "../models/Message";

export const getMessage = async (req: Request, res: Response) => {
  try {
    const roomId = req.params.roomId;
    const messages = await Message.find({ roomId }).populate(
      "user",
      "name avatar",
    );

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: "Erreur de recupération des message" });
  }
};
