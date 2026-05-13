import { Request, Response } from "express";
import { getUserById } from "./user.service";

export const getProfile = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = req.user!.id; // มาจาก authenticate middleware
  const user = await getUserById(userId);

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json(user);
};
