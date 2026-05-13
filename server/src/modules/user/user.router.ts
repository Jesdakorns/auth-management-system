import { Router } from 'express';
import { getProfile } from './user.controller';
import { authorize } from '../../middlewares/authorize';

const router = Router();

router.get('/', authorize('PERMISSIONS.READ'), getProfile);

export default router;
