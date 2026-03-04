import prisma from "../../../shared/prisma";
import { IPaginationOptions } from "../../interfaces/pagination";
import { paginationHelper } from "../../../helpers/paginationHelper";
import { taskSearchAbleFields } from "./task.constant";
import { ICreateTaskRequest, IUpdateTaskRequest } from "./task.interface";

const createTask = async (
  userId: string,
  payload: ICreateTaskRequest
) => {
  const taskData = {
    title: payload.title,
    description: payload.description,
    status: payload.status || "TODO",
    priority: payload.priority || "MEDIUM",
    userId,
  };

  const result = await (prisma as any).task.create({
    data: taskData,
    include: {
      user: true,
    },
  });

  return result;
};

const getUserTasks = async (
  userId: string,
  params: any,
  options: IPaginationOptions
) => {
  const { page, limit, skip } = paginationHelper.calculatePagination(options);
  const { searchTerm, ...filterData } = params;

  const andConditions: any[] = [];

  andConditions.push({
    userId,
  });

  if (searchTerm) {
    andConditions.push({
      OR: taskSearchAbleFields.map((field) => ({
        [field]: {
          contains: searchTerm,
          mode: "insensitive",
        },
      })),
    });
  }

  if (Object.keys(filterData).length > 0) {
    andConditions.push({
      AND: Object.keys(filterData).map((key) => ({
        [key]: filterData[key],
      })),
    });
  }

  const whereConditions: any =
    andConditions.length > 0 ? { AND: andConditions } : {};

  const result = await (prisma as any).task.findMany({
    where: whereConditions,
    skip,
    take: limit,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      user: true,
    },
  });

  const total = await (prisma as any).task.count({
    where: whereConditions,
  });

  return {
    data: result,
    total,
    page,
    limit,
  };
};

const getTaskById = async (id: string, userId: string) => {
  const result = await (prisma as any).task.findFirst({
    where: {
      id,
      userId,
    },
    include: {
      user: true,
    },
  });

  return result;
};

const updateTask = async (
  id: string,
  userId: string,
  payload: IUpdateTaskRequest
) => {
  // Verify task belongs to user
  const task = await (prisma as any).task.findFirst({
    where: {
      id,
      userId,
    },
  });

  if (!task) {
    throw new Error("Task not found or unauthorized");
  }

  const result = await (prisma as any).task.update({
    where: { id },
    data: payload,
    include: {
      user: true,
    },
  });

  return result;
};

const deleteTask = async (id: string, userId: string) => {
  // Verify task belongs to user
  const task = await (prisma as any).task.findFirst({
    where: {
      id,
      userId,
    },
  });

  if (!task) {
    throw new Error("Task not found or unauthorized");
  }

  const result = await (prisma as any).task.delete({
    where: { id },
    include: {
      user: true,
    },
  });

  return result;
};

export const taskService = {
  createTask,
  getUserTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
