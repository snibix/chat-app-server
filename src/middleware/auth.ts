import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (token == null) return res.sendStatus(401);
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

    req.user = decoded as { id: string };
    next();
  } catch (error) {
    res.status(401).json({ message: "Non Autorisé" });
  }
};
