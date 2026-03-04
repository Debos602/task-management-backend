import { z } from "zod";

const createTaskSchema = z.object({
  body: z.object({
    title: z.string({ error: "Title is required" }).min(3, "Title must be at least 3 characters"),
    description: z.string().optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  }),
});

const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(3).optional(),
    description: z.string().optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  }),
});

const getTasksSchema = z.object({
  query: z.object({
    userId: z.string().uuid("Invalid user ID format"),
    page: z.string().optional(),
    limit: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
  }),
});

export const taskValidation = {
  createTaskSchema,
  updateTaskSchema,
  getTasksSchema,
};
