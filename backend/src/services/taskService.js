import Task from '../models/Task.js';

const getAllTasks = async ({ userId, status, search, page, limit }) => {
  const query = { userId };

  if (status && status !== 'all') {
    query.status = status;
  }

  if (search && search.trim() !== '') {
    query.title = { $regex: search.trim(), $options: 'i' };
  }

  const pageNumber = parseInt(page, 10) || 1;
  const pageLimit = parseInt(limit, 10) || 6;
  const skip = (pageNumber - 1) * pageLimit;

  const total = await Task.countDocuments(query);
  const tasks = await Task.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(pageLimit);

  return {
    tasks,
    total,
    page: pageNumber,
    pages: Math.ceil(total / pageLimit),
  };
};

const getTaskById = async (taskId, userId) => {
  const task = await Task.findOne({ _id: taskId, userId });
  return task;
};

const createTask = async ({ title, description, userId }) => {
  const task = await Task.create({ title, description, userId });
  return task;
};

const updateTask = async (taskId, userId, updateData) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId },
    { ...updateData },
    { new: true, runValidators: true }
  );
  return task;
};

const deleteTask = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({ _id: taskId, userId });
  return task;
};

const toggleTaskStatus = async (taskId, userId) => {
  const task = await Task.findOne({ _id: taskId, userId });
  if (!task) return null;

  task.status = task.status === 'pending' ? 'completed' : 'pending';
  await task.save();
  return task;
};

export { getAllTasks, getTaskById, createTask, updateTask, deleteTask, toggleTaskStatus };
