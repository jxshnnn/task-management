import { Router } from 'express';
import { body } from 'express-validator';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';

const router = Router();

router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(
    [
      body('title').trim().notEmpty().withMessage('Task title is required'),
      body('description').optional().trim(),
    ],
    validate,
    createTask
  );

router
  .route('/:id')
  .get(getTask)
  .put(
    [
      body('title').trim().notEmpty().withMessage('Task title is required'),
      body('description').optional().trim(),
    ],
    validate,
    updateTask
  )
  .delete(deleteTask);

router.patch('/:id/status', updateTaskStatus);

export default router;
