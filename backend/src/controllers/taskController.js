import * as taskService from '../services/taskService.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

const getTasks = asyncHandler(async (req, res) => {
  const { status, search, page, limit } = req.query;
  const result = await taskService.getAllTasks({
    userId: req.user._id,
    status,
    search,
    page,
    limit,
  });
  return res.status(200).json(new ApiResponse(200, 'Tasks fetched successfully', result));
});

const getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user._id);
  if (!task) {
    return res.status(404).json(new ApiResponse(404, 'Task not found'));
  }
  return res.status(200).json(new ApiResponse(200, 'Task fetched successfully', { task }));
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  const task = await taskService.createTask({
    title,
    description,
    userId: req.user._id,
  });
  return res.status(201).json(new ApiResponse(201, 'Task created successfully', { task }));
});

const updateTask = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  const task = await taskService.updateTask(req.params.id, req.user._id, {
    title,
    description,
  });
  if (!task) {
    return res.status(404).json(new ApiResponse(404, 'Task not found'));
  }
  return res.status(200).json(new ApiResponse(200, 'Task updated successfully', { task }));
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await taskService.deleteTask(req.params.id, req.user._id);
  if (!task) {
    return res.status(404).json(new ApiResponse(404, 'Task not found'));
  }
  return res.status(200).json(new ApiResponse(200, 'Task deleted successfully'));
});

const updateTaskStatus = asyncHandler(async (req, res) => {
  const task = await taskService.toggleTaskStatus(req.params.id, req.user._id);
  if (!task) {
    return res.status(404).json(new ApiResponse(404, 'Task not found'));
  }
  return res.status(200).json(new ApiResponse(200, 'Task status updated', { task }));
});

export { getTasks, getTask, createTask, updateTask, deleteTask, updateTaskStatus };
