import Task from "../models/Task.js";

export const getAllTasksByUser = async (userId) =>
  Task.find({ userId }).sort({ createdAt: -1 });

export const createTask = async ({ title, description, status, userId }) =>
  Task.create({ title, description, status, userId });

export const updateTask = async (taskId, userId, updates) => {
  const task = await Task.findById(taskId);
  if (!task) return null;
  if (task.userId !== userId) throw new Error("FORBIDDEN");
  Object.assign(task, updates);
  return task.save();
};
