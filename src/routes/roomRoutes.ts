import { Router } from "express";
import { getMessage } from "../controllers/messageController";
import { createRoom, getRooms } from "../controllers/roomController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/rooms", createRoom);
router.get("/rooms", getRooms);
router.get("/rooms/:roomId/messages", authMiddleware, getMessage);

export default router;
