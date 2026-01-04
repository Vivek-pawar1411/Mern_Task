import { Router } from "express";
import { validateLeadPublic } from "../controllers/publicController.js";

const router = Router();

router.post("/validate-lead", validateLeadPublic);

export default router;
