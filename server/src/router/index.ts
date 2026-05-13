import { Router } from "express";
import authRouter from "../modules/auth/auth.router";
import { authenticate } from "../middlewares/authenticate";
import userRouter from "../modules/user/user.router";

const router = Router();
const apiRouter = Router();

// Public routes
apiRouter.use("/auth", authRouter);

// Protected routes
apiRouter.use("/users", authenticate, userRouter);

router.use("/api", apiRouter);

export default router;
