import bcrypt from "bcrypt";
import crypto from "crypto";
import { Request } from "express";
import jwt from "jsonwebtoken";
import prisma from "../../database/prisma";
import { Prisma } from "../../generated/prisma/client";
import { AppError } from "../../middlewares/errorHandler";
import { IRegisterSchema, TCreateRoleSchema } from "./schema";
import { JWT_SECRET } from "../../config/constants";

const hashToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");

interface IJwtGenerate {
  id: number;
  email: string;
}

const jwtGenerate = ({ id, email }: IJwtGenerate) => {
  const accessToken = jwt.sign({ id, email }, JWT_SECRET, { expiresIn: "20s" });
  return accessToken;
};

const jwtRefreshTokenGenerate = ({ id, email }: IJwtGenerate) => {
  const refreshToken = jwt.sign({ id, email }, JWT_SECRET, { expiresIn: "7d" });

  return refreshToken;
};

const validateCredentials = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new AppError(401, "", "Invalid email or password");
  if (user.status === "inactive")
    throw new AppError(403, "", "Account is disabled");
  return user;
};

export const loginService = async (req: Request) => {
  const { email, password } = req.body;
  const userAgent = req.headers["user-agent"];

  const user = await validateCredentials(email, password);

  const accessToken = jwtGenerate(user);
  const refreshToken = jwtRefreshTokenGenerate(user);

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const tokenHash = hashToken(refreshToken);

  const existingSession = await prisma.userSession.findFirst({
    where: { userId: user.id, userAgent, isRevoked: false },
  });

  if (existingSession) {
    await prisma.userSession.update({
      where: { id: existingSession.id },
      data: {
        refreshTokenHash: tokenHash,
        ipAddress: req.ip,
        expiresAt,
        lastActiveAt: new Date(),
        rotatedFrom: null,
        replacedBy: null,
      },
    });
  } else {
    await prisma.userSession.create({
      data: {
        userId: user.id,
        refreshTokenHash: tokenHash,
        userAgent,
        ipAddress: req.ip,
        expiresAt,
      },
    });
  }

  return { accessToken, refreshToken };
};

export const refreshTokenService = async (req: Request) => {
  const { refreshToken } = req.body;
  const userAgent = req.headers["user-agent"];
  try {
    jwt.verify(refreshToken, JWT_SECRET);
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw new AppError(401, "", "Refresh token has expired");
    }
    throw new AppError(401, "", "Invalid refresh token");
  }

  const tokenHash = hashToken(refreshToken);
  const session = await prisma.userSession.findFirst({
    where: {
      refreshTokenHash: tokenHash,
      userAgent,
    },
  });

  if (!session) throw new AppError(401, "", "Invalid refresh token");

  if (session.isRevoked) {
    await prisma.userSession.updateMany({
      where: { userId: session.userId, isRevoked: false },
      data: { isRevoked: true },
    });
    throw new AppError(401, "", "Refresh token reuse detected");
  }

  if (session.expiresAt < new Date()) {
    throw new AppError(401, "", "Refresh token has expired");
  }

  const user = await prisma.user.findUniqueOrThrow({
    where: { id: session.userId },
  });

  if (user.status === "inactive") {
    await prisma.userSession.update({
      where: { id: session.id },
      data: { isRevoked: true },
    });
    throw new AppError(403, "", "Account is disabled");
  }

  const accessToken = jwtGenerate(user);
  const newRefreshToken = jwtRefreshTokenGenerate(user);

  const newTokenHash = hashToken(newRefreshToken);

  await prisma.$transaction([
    prisma.userSession.update({
      where: { id: session.id },
      data: { isRevoked: true, replacedBy: newTokenHash },
    }),
    prisma.userSession.create({
      data: {
        userId: user.id,
        refreshTokenHash: newTokenHash,
        userAgent: req.headers["user-agent"],
        ipAddress: req.ip,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        rotatedFrom: tokenHash,
      },
    }),
  ]);

  return { accessToken, refreshToken: newRefreshToken };
};

export const registerService = async ({ email, password }: IRegisterSchema) => {
  const passwordHash = await bcrypt.hash(password, 10);
  try {
    return await prisma.user.create({
      data: { email, password: passwordHash },
    });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(409, "2002", "Email already in use");
    }
    throw error;
  }
};

export const createRoleService = async ({
  name,
  description,
}: TCreateRoleSchema) => {
  try {
    return await prisma.role.create({ data: { name, description } });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(409, "2002", "Role name already exists");
    }
    throw error;
  }
};
export const createPermissionService = async ({
  name,
  description,
}: TCreateRoleSchema) => {
  try {
    return await prisma.permission.create({ data: { name, description } });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(409, "2002", "Permission name already exists");
    }
    throw error;
  }
};

export const logoutService = async (refreshToken: string) => {
  const tokenHash = hashToken(refreshToken);

  const session = await prisma.userSession.findFirst({
    where: { refreshTokenHash: tokenHash },
  });

  if (!session || session.isRevoked) {
    throw new AppError(401, "", "Invalid refresh token");
  }

  await prisma.userSession.update({
    where: { id: session.id },
    data: { isRevoked: true },
  });
};
