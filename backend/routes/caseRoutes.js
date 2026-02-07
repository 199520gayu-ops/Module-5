import express from "express";
import {
  createCase,
  getCases,
  getCaseById,
  updateCase,
  patchCase,
  deleteCase
} from "../controllers/caseController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createCase);
router.get("/", authMiddleware, getCases);
router.get("/:id", authMiddleware, getCaseById);
router.put("/:id", authMiddleware, updateCase);
router.patch("/:id", authMiddleware, patchCase);
router.delete("/:id", authMiddleware, deleteCase);

export default router;

