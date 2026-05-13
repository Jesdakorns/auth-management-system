import { reset } from "./../../node_modules/effect/src/FiberRef";
import { Request, Response } from "express";
import {
  createPermissionService,
  createRoleService,
  loginService,
  logoutService,
  refreshTokenService,
  registerService,
} from "./auth.service";

export const login = async (req: Request, res: Response): Promise<void> => {
  const result = await loginService(req);
  res.json(result);
};

export const refreshToken = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const result = await refreshTokenService(req);
  res.json(result);
};

export const register = async (req: Request, res: Response): Promise<void> => {
  const result = await registerService(req.body);
  res.status(201).json(result);
};

export const createRole = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const result = await createRoleService(req.body);
  res.status(201).json(result);
};

export const createPermission = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const result = await createPermissionService(req.body);
  res.status(201).json(result);
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  await logoutService(req.body.refreshToken);
  res.json({ message: "Logged out successfully" });
};
