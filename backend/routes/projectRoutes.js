import express from "express";
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  toggleLikeProject,
  updateProject,
  updateProjectApproval
} from "../controllers/projectController.js";
import { adminOnly, optionalProtect, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", optionalProtect, getProjects);
router.get("/:id", optionalProtect, getProjectById);
router.post("/", protect, createProject);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, deleteProject);
router.patch("/:id/like", protect, toggleLikeProject);
router.patch("/:id/approval", protect, adminOnly, updateProjectApproval);

export default router;
