import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email({
      error: (issue) =>
        issue.input == null ? "Email is required" : "Invalid email format",
    })
    .trim()
    .toLowerCase(),
  password: z
    .string({ message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" })
    .max(72, { message: "Password too long" }),
});

export type ILoginSchema = z.infer<typeof loginSchema>;

export const refreshTokenSchema = z.object({
  refreshToken: z.string({ message: "refreshToken is required" }),
});

export type IRefreshTokenSchema = z.infer<typeof refreshTokenSchema>;

export const registerSchema = loginSchema;
export type IRegisterSchema = z.infer<typeof registerSchema>;

export const createRoleSchema = z.object({
  name: z.string({ message: "Name is required" }),
  description: z.string().optional(),
});
export type TCreateRoleSchema = z.infer<typeof createRoleSchema>;

export const createPermissionSchema = createRoleSchema;
export type ICreatePermissionSchema = z.infer<typeof registerSchema>;
