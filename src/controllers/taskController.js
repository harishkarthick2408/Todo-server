import asyncHandler from "../utils/asyncHandler.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";
import {
  getAllTasksByUser,
  createTask,
  updateTask,
} from "../services/taskService.js";

export const getTasksController = asyncHandler(async (req, res) => {
  const tasks = await getAllTasksByUser(req.user.uid);
  return successResponse(res, tasks, "Tasks retrieved");
});

export const createTaskController = asyncHandler(async (req, res) => {
  const { title, description, status } = req.body;
  const task = await createTask({
    title,
    description,
    status,
    userId: req.user.uid,
  });
  return successResponse(res, task, "Task created", 201);
});

export const updateTaskController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = {};
  if (req.body.title !== undefined) updates.title = req.body.title;
  if (req.body.description !== undefined) updates.description = req.body.description;
  if (req.body.status !== undefined) updates.status = req.body.status;

  try {
    const task = await updateTask(id, req.user.uid, updates);
    if (!task) {
      return errorResponse(res, "Task not found", 404);
    }
    return successResponse(res, task, "Task updated");
  } catch (error) {
    if (error.message === "FORBIDDEN") {
      return errorResponse(res, "You do not have permission to update this task", 403);
    }
    throw error;
  }
});
