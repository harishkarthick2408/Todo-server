import { body, validationResult } from "express-validator";
import { TASK_STATUS_VALUES } from "../constants/taskStatus.js";

export const createTaskValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .trim()
    .isLength({ max: 150 })
    .withMessage("Title must be at most 150 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description must be at most 1000 characters"),
  body("status")
    .optional()
    .isIn(TASK_STATUS_VALUES)
    .withMessage("Status must be a valid value"),
];

export const updateTaskValidation = [
  body("status")
    .optional()
    .isIn(TASK_STATUS_VALUES)
    .withMessage("Status must be a valid value"),
  body("title")
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage("Title must be at most 150 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description must be at most 1000 characters"),
  body().custom((value, { req }) => {
    const { title, description, status } = req.body;
    if (title === undefined && description === undefined && status === undefined) {
      throw new Error("At least one field must be provided");
    }
    return true;
  }),
];

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      data: errors.array(),
    });
  }
  return next();
};
