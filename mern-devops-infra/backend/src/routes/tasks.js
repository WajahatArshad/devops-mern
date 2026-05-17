import express from 'express';
import { createTask, deleteTask, listTasks, updateTask } from '../controllers/taskController.js';

const router = express.Router();

router.get('/', listTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
