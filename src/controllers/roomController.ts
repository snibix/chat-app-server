import { Request, Response } from "express";
import { Room } from "../models/Room";

export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await Room.find().populate("members", "name avatar");
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const createRoom = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    const roomExisting = await Room.findOne({ name });
    if (roomExisting) {
      return res.status(400).json({ message: "Nom du salon déja utilisé" });
    }

    const room = await Room.create({
      name,
      description,
    });

    res.status(201).json({ room });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};
