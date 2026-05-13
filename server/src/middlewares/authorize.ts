import { Request, Response, NextFunction } from "express";
import prisma from "../database/prisma";

export const authorize = (...requiredPermissions: string[]) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    if (!req.user) {
      res.status(401).json({ message: "Unauthenticated" });
      return;
    }

    const userWithPermissions = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        role: {
          select: {
            role: {
              select: {
                permission: {
                  select: {
                    permission: { select: { name: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!userWithPermissions) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    const userPermissions = new Set(
      userWithPermissions.role.flatMap((ur) =>
        ur.role.permission.map((rp) => rp.permission.name),
      ),
    );

    const hasAll = requiredPermissions.every((p) => userPermissions.has(p));

    if (!hasAll) {
      res.status(403).json({ message: "Forbidden: insufficient permissions" });
      return;
    }

    next();
  };
};
