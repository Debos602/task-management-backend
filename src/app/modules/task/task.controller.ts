import { Request, Response } from "express";
import { taskService } from "./task.service";
import { taskValidation } from "./task.validation";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import httpStatus from "http-status";
import pick from "../../../shared/pick";
import { taskFilterableFields } from "./task.constant";
import { IAuthUser } from "../../interfaces/common";

const createTask = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {
  const user = req.user;
  req.body = taskValidation.createTaskSchema.parse(req.body);

  const result = await taskService.createTask(user!.id, req.body.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Task created successfully",
    data: result,
  });
});

const getUserTasks = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {
  const user = req.user;
  const params = pick(req.query, ["searchTerm", ...taskFilterableFields]);
  const options = pick(req.query, ["page", "limit", "sortBy", "sortOrder"]);

  const result = await taskService.getUserTasks(user!.id, params, options);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Tasks retrieved successfully",
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
    },
    data: result.data,
  });
});

const getTaskById = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {
  const user = req.user;
  const { id } = req.params;

  const result = await taskService.getTaskById(id, user!.id);

  if (!result) {
    sendResponse(res, {
      statusCode: httpStatus.NOT_FOUND,
      success: false,
      message: "Task not found",
      data: null,
    });
    return;
  }

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Task retrieved successfully",
    data: result,
  });
});

const updateTask = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {
  const user = req.user;
  const { id } = req.params;
  req.body = taskValidation.updateTaskSchema.parse(req.body);

  const result = await taskService.updateTask(id, user!.id, req.body.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Task updated successfully",
    data: result,
  });
});

const deleteTask = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {
  const user = req.user;
  const { id } = req.params;

  const result = await taskService.deleteTask(id, user!.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Task deleted successfully",
    data: result,
  });
});

export const taskController = {
  createTask,
  getUserTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
