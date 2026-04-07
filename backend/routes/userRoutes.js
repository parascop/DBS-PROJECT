import express from "express";
import { getStudentProfile, searchStudents } from "../controllers/userController.js";
import { optionalProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", optionalProtect, searchStudents);
router.get("/:id", optionalProtect, getStudentProfile);

export default router;
