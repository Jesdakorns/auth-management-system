import { Router } from 'express';
import {
  createPermission,
  createRole,
  login,
  logout,
  refreshToken,
  register,
} from './auth.controller';
import { validateBody } from '../../middlewares/validateBody';
import {
  createPermissionSchema,
  createRoleSchema,
  loginSchema,
  refreshTokenSchema,
  registerSchema,
} from './schema';

const router = Router();

router.post('/login', validateBody(loginSchema), login);
router.post('/refresh-token', validateBody(refreshTokenSchema), refreshToken);
router.post('/logout', validateBody(refreshTokenSchema), logout);
router.post('/register', validateBody(registerSchema), register);
router.post('/create-role', validateBody(createRoleSchema), createRole);
router.post('/create-permission', validateBody(createPermissionSchema), createPermission);

export default router;
