import { Role } from "@prisma/client";
import express from "express";
import auth from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { taskController } from "./task.controller";
import { taskValidation } from "./task.validation";

const router = express.Router();

// Create a new task
router.post(
  "/",
  auth(Role.USER, Role.ADMIN),
  validateRequest(taskValidation.createTaskSchema),
  taskController.createTask
);

// Get user tasks
router.get(
  "/",
  auth(Role.USER, Role.ADMIN),
  taskController.getUserTasks
);

// Get task by ID
router.get(
  "/:id",
  auth(Role.USER, Role.ADMIN),
  taskController.getTaskById
);

// Update task
router.patch(
  "/:id",
  auth(Role.USER, Role.ADMIN),
  validateRequest(taskValidation.updateTaskSchema),
  taskController.updateTask
);

// Delete task
router.delete(
  "/:id",
  auth(Role.USER, Role.ADMIN),
  taskController.deleteTask
);

export const taskRoutes = router;
