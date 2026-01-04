import { Router } from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createSource, listSources } from "../controllers/sourceController.js";

const router = Router();

router.post("/", authMiddleware, createSource);
router.get("/", authMiddleware, listSources);

export default router;
