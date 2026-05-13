import { Router } from "express";
import {
  createPermission,
  createRole,
  login,
  logout,
  refreshToken,
  register,
} from "./auth.controller";
import { validateBody } from "../../middlewares/validateBody";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  createPermissionSchema,
  createRoleSchema,
  loginSchema,
  refreshTokenSchema,
  registerSchema,
} from "./schema";

const router = Router();

router.post("/login", validateBody(loginSchema), asyncHandler(login));
router.post(
  "/refresh-token",
  validateBody(refreshTokenSchema),
  asyncHandler(refreshToken),
);
router.post(
  "/logout",
  validateBody(refreshTokenSchema),
  asyncHandler(logout),
);
router.post("/register", validateBody(registerSchema), asyncHandler(register));
router.post(
  "/create-role",
  validateBody(createRoleSchema),
  asyncHandler(createRole),
);
router.post(
  "/create-permission",
  validateBody(createPermissionSchema),
  asyncHandler(createPermission),
);

export default router;
