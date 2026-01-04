import { Router } from "express";
import { authMiddleware } from "../middleware/auth.js";
import { listLeads, createLeadFromDashboard } from "../controllers/leadController.js";

const router = Router();

router.get("/", authMiddleware, listLeads);
router.post("/", authMiddleware, createLeadFromDashboard);

export default router;
