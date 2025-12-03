import { Router } from 'express';
import * as taskCtrl from '../controllers/task.controller';
import { requireAuth } from '../middlewares/auth';

const router = Router();

router.get('/', requireAuth, taskCtrl.getTasks);
router.post('/', requireAuth, taskCtrl.createTask);
router.get('/:id', requireAuth, taskCtrl.getTask);
router.put('/:id', requireAuth, taskCtrl.updateTask);
router.delete('/:id', requireAuth, taskCtrl.deleteTask);

export default router;
