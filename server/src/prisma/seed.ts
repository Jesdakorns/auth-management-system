import * as dotenv from "dotenv";
dotenv.config({ path: `.env.${process.env.NODE_ENV ?? "development"}`, override: true });

import bcrypt from "bcrypt";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT, POSTGRES_DB } = process.env;
const connectionString = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}`;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const permissions = [
  { name: "user:read", description: "View user" },
  { name: "user:write", description: "Create and update user" },
  { name: "user:delete", description: "Delete user" },
  { name: "role:read", description: "View role" },
  { name: "role:write", description: "Create and update role" },
  { name: "role:delete", description: "Delete role" },
  { name: "permission:read", description: "View permission" },
  { name: "permission:write", description: "Create and update permission" },
  { name: "permission:delete", description: "Delete permission" },
];

const roles: { name: string; description: string; permissions: string[] }[] = [
  {
    name: "admin",
    description: "Full system access",
    permissions: permissions.map((p) => p.name),
  },
  {
    name: "manager",
    description: "Manage users and view roles",
    permissions: ["user:read", "user:write", "role:read", "permission:read"],
  },
  {
    name: "user",
    description: "Basic read-only access",
    permissions: ["user:read"],
  },
];

async function main() {
  console.log("Clearing database...");
  await prisma.rolePermission.deleteMany();
  await prisma.userRole.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.user.deleteMany();

  console.log("Seeding permissions...");
  for (const perm of permissions) {
    await prisma.permission.upsert({
      where: { name: perm.name },
      update: {},
      create: perm,
    });
  }

  console.log("Seeding roles...");
  for (const role of roles) {
    const { permissions: rolePerms, ...roleData } = role;

    const existing = await prisma.role.findUnique({
      where: { name: role.name },
    });

    if (existing) {
      await prisma.rolePermission.deleteMany({
        where: { roleId: existing.id },
      });
      await prisma.role.update({
        where: { id: existing.id },
        data: {
          ...roleData,
          permission: {
            create: rolePerms.map((name) => ({
              permission: { connect: { name } },
            })),
          },
        },
      });
    } else {
      await prisma.role.create({
        data: {
          ...roleData,
          permission: {
            create: rolePerms.map((name) => ({
              permission: { connect: { name } },
            })),
          },
        },
      });
    }
  }

  console.log("Seeding admin user...");
  const passwordHash = await bcrypt.hash("admin1234", 10);
  const adminRole = await prisma.role.findUnique({ where: { name: "admin" } });
  await prisma.user.create({
    data: {
      email: "admin@admin.com",
      password: passwordHash,
      role: {
        create: [{ role: { connect: { id: adminRole!.id } } }],
      },
    },
  });

  console.log("Done.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
