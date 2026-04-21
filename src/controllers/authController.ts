import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User";

export const register = async (req: Request, res: Response) => {
  try {
    // 1. Récupérer les données du body
    const { name, email, password } = req.body;

    // 2. Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // 3. Hasher le password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Créer l'utilisateur
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 5. Générer le token JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
      expiresIn: "7d",
    });

    // 6. Retourner le token + user
    res.status(201).json({ token, user });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect" });
    }
    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect" });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "24h" },
    );

    res.status(200).json({ token, user });
  } catch (error) {
    res.status(500).json({ message: "Erreur Serveur" });
  }
};
