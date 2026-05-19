import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  createTaskValidation,
  updateTaskValidation,
  validate,
} from "../validations/taskValidation.js";
import {
  getTasksController,
  createTaskController,
  updateTaskController,
} from "../controllers/taskController.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getTasksController);
router.post("/", createTaskValidation, validate, createTaskController);
router.patch("/:id", updateTaskValidation, validate, updateTaskController);

export default router;
