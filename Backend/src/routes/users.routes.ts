import { Router } from 'express';
import { listUsers, getUser } from '../controllers/user.controller';
import { requireAuth, requireAdmin } from '../middlewares/auth';

const router = Router();

router.get('/', requireAuth, requireAdmin, listUsers);
router.get('/:id', requireAuth, getUser);

export default router;
