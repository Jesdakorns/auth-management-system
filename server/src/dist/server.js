"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/tsup/assets/cjs_shims.js
var getImportMetaUrl = () => typeof document === "undefined" ? new URL(`file:${__filename}`).href : document.currentScript && document.currentScript.tagName.toUpperCase() === "SCRIPT" ? document.currentScript.src : new URL("main.js", document.baseURI).href;
var importMetaUrl = /* @__PURE__ */ getImportMetaUrl();

// server.ts
var import_config2 = require("dotenv/config");

// app.ts
var import_cors = __toESM(require("cors"));
var import_express4 = __toESM(require("express"));

// middlewares/errorHandler.ts
var AppError = class extends Error {
  constructor(statusCode, code, message) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.name = "AppError";
  }
};
var errorHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ code: err.code, message: err.message });
    return;
  }
  if (err instanceof Error) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
  res.status(500).json({ message: "Unknown error" });
};

// middlewares/requestLogger.ts
var requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${(/* @__PURE__ */ new Date()).toISOString()}] ${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
  });
  next();
};

// router/index.ts
var import_express3 = require("express");

// modules/auth/auth.router.ts
var import_express = require("express");

// modules/auth/auth.service.ts
var import_bcrypt = __toESM(require("bcrypt"));
var import_crypto = __toESM(require("crypto"));
var import_jsonwebtoken = __toESM(require("jsonwebtoken"));

// database/prisma.ts
var import_config = require("dotenv/config");
var import_adapter_pg = require("@prisma/adapter-pg");

// generated/prisma/client.ts
var path = __toESM(require("path"));
var import_node_url = require("url");

// generated/prisma/internal/class.ts
var runtime = __toESM(require("@prisma/client/runtime/client"));
var config = {
  "previewFeatures": [],
  "clientVersion": "7.8.0",
  "engineVersion": "3c6e192761c0362d496ed980de936e2f3cebcd3a",
  "activeProvider": "postgresql",
  "inlineSchema": 'model Permission {\n  id          Int      @id @default(autoincrement())\n  name        String   @unique @db.VarChar(255)\n  description String?  @db.Text\n  status      Status   @default(active)\n  createdAt   DateTime @default(now()) @map("created_at")\n  updatedAt   DateTime @updatedAt @map("updated_at")\n\n  role RolePermission[]\n\n  @@map("permission")\n}\n\nmodel Role {\n  id          Int      @id @default(autoincrement())\n  name        String   @unique @db.VarChar(255)\n  description String?  @db.Text\n  status      Status   @default(active)\n  createdAt   DateTime @default(now()) @map("created_at")\n  updatedAt   DateTime @updatedAt @map("updated_at")\n\n  user       UserRole[]\n  permission RolePermission[]\n\n  @@map("role")\n}\n\nmodel RolePermission {\n  permissionId Int @map("permission_id")\n  roleId       Int @map("role_id")\n\n  permission Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)\n  role       Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)\n\n  @@id([permissionId, roleId])\n  @@map("role_permission")\n}\n\n// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nenum Status {\n  active\n  inactive\n}\n\nmodel User {\n  id        Int      @id @default(autoincrement())\n  email     String   @unique @db.VarChar(255)\n  password  String   @map("password") @db.Text\n  status    Status   @default(active)\n  createdAt DateTime @default(now()) @map("created_at")\n  updatedAt DateTime @updatedAt @map("updated_at")\n\n  role         UserRole[]\n  userSessions UserSession[]\n\n  @@map("user")\n}\n\nmodel UserSession {\n  id     Int @id @default(autoincrement())\n  userId Int\n\n  refreshTokenHash String  @map("refresh_token_hash")\n  deviceId         String? @map("device_id")\n  userAgent        String? @map("user_agent")\n  ipAddress        String? @map("ip_address")\n\n  isRevoked Boolean @default(false) @map("is_revoked")\n\n  createdAt    DateTime @default(now()) @map("created_at")\n  lastActiveAt DateTime @default(now()) @map("last_active_at")\n  expiresAt    DateTime @map("expires_at")\n\n  rotatedFrom String? @map("rotated_from")\n  replacedBy  String? @map("replaced_by")\n\n  user User @relation(fields: [userId], references: [id])\n\n  @@unique([userId, deviceId])\n  @@map("user_session")\n}\n\nmodel UserRole {\n  userId Int @map("user_id")\n  roleId Int @map("role_id")\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n  role Role @relation(fields: [roleId], references: [id], onDelete: Cascade)\n\n  @@id([userId, roleId])\n  @@map("user_role")\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"Permission":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"Status"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"role","kind":"object","type":"RolePermission","relationName":"PermissionToRolePermission"}],"dbName":"permission"},"Role":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"Status"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"user","kind":"object","type":"UserRole","relationName":"RoleToUserRole"},{"name":"permission","kind":"object","type":"RolePermission","relationName":"RoleToRolePermission"}],"dbName":"role"},"RolePermission":{"fields":[{"name":"permissionId","kind":"scalar","type":"Int","dbName":"permission_id"},{"name":"roleId","kind":"scalar","type":"Int","dbName":"role_id"},{"name":"permission","kind":"object","type":"Permission","relationName":"PermissionToRolePermission"},{"name":"role","kind":"object","type":"Role","relationName":"RoleToRolePermission"}],"dbName":"role_permission"},"User":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"email","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String","dbName":"password"},{"name":"status","kind":"enum","type":"Status"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"role","kind":"object","type":"UserRole","relationName":"UserToUserRole"},{"name":"userSessions","kind":"object","type":"UserSession","relationName":"UserToUserSession"}],"dbName":"user"},"UserSession":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"userId","kind":"scalar","type":"Int"},{"name":"refreshTokenHash","kind":"scalar","type":"String","dbName":"refresh_token_hash"},{"name":"deviceId","kind":"scalar","type":"String","dbName":"device_id"},{"name":"userAgent","kind":"scalar","type":"String","dbName":"user_agent"},{"name":"ipAddress","kind":"scalar","type":"String","dbName":"ip_address"},{"name":"isRevoked","kind":"scalar","type":"Boolean","dbName":"is_revoked"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"lastActiveAt","kind":"scalar","type":"DateTime","dbName":"last_active_at"},{"name":"expiresAt","kind":"scalar","type":"DateTime","dbName":"expires_at"},{"name":"rotatedFrom","kind":"scalar","type":"String","dbName":"rotated_from"},{"name":"replacedBy","kind":"scalar","type":"String","dbName":"replaced_by"},{"name":"user","kind":"object","type":"User","relationName":"UserToUserSession"}],"dbName":"user_session"},"UserRole":{"fields":[{"name":"userId","kind":"scalar","type":"Int","dbName":"user_id"},{"name":"roleId","kind":"scalar","type":"Int","dbName":"role_id"},{"name":"user","kind":"object","type":"User","relationName":"UserToUserRole"},{"name":"role","kind":"object","type":"Role","relationName":"RoleToUserRole"}],"dbName":"user_role"}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","orderBy","cursor","permission","role","user","userSessions","_count","Permission.findUnique","Permission.findUniqueOrThrow","Permission.findFirst","Permission.findFirstOrThrow","Permission.findMany","data","Permission.createOne","Permission.createMany","Permission.createManyAndReturn","Permission.updateOne","Permission.updateMany","Permission.updateManyAndReturn","create","update","Permission.upsertOne","Permission.deleteOne","Permission.deleteMany","having","_avg","_sum","_min","_max","Permission.groupBy","Permission.aggregate","Role.findUnique","Role.findUniqueOrThrow","Role.findFirst","Role.findFirstOrThrow","Role.findMany","Role.createOne","Role.createMany","Role.createManyAndReturn","Role.updateOne","Role.updateMany","Role.updateManyAndReturn","Role.upsertOne","Role.deleteOne","Role.deleteMany","Role.groupBy","Role.aggregate","RolePermission.findUnique","RolePermission.findUniqueOrThrow","RolePermission.findFirst","RolePermission.findFirstOrThrow","RolePermission.findMany","RolePermission.createOne","RolePermission.createMany","RolePermission.createManyAndReturn","RolePermission.updateOne","RolePermission.updateMany","RolePermission.updateManyAndReturn","RolePermission.upsertOne","RolePermission.deleteOne","RolePermission.deleteMany","RolePermission.groupBy","RolePermission.aggregate","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","User.upsertOne","User.deleteOne","User.deleteMany","User.groupBy","User.aggregate","UserSession.findUnique","UserSession.findUniqueOrThrow","UserSession.findFirst","UserSession.findFirstOrThrow","UserSession.findMany","UserSession.createOne","UserSession.createMany","UserSession.createManyAndReturn","UserSession.updateOne","UserSession.updateMany","UserSession.updateManyAndReturn","UserSession.upsertOne","UserSession.deleteOne","UserSession.deleteMany","UserSession.groupBy","UserSession.aggregate","UserRole.findUnique","UserRole.findUniqueOrThrow","UserRole.findFirst","UserRole.findFirstOrThrow","UserRole.findMany","UserRole.createOne","UserRole.createMany","UserRole.createManyAndReturn","UserRole.updateOne","UserRole.updateMany","UserRole.updateManyAndReturn","UserRole.upsertOne","UserRole.deleteOne","UserRole.deleteMany","UserRole.groupBy","UserRole.aggregate","AND","OR","NOT","userId","roleId","equals","in","notIn","lt","lte","gt","gte","not","id","refreshTokenHash","deviceId","userAgent","ipAddress","isRevoked","createdAt","lastActiveAt","expiresAt","rotatedFrom","replacedBy","contains","startsWith","endsWith","email","password","Status","status","updatedAt","every","some","none","permissionId","name","description","userId_deviceId","userId_roleId","permissionId_roleId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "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_AQAwcQAAWQAQcgAAvwEAMHQCAKIBACGTAQIAogEAIQMAAAADACABAABYADAZAABZACADAAAAAwAgAQAABAAwAgAABQAgCwQAAL0BACAGAAC-AQAgcAAAuAEAMHEAAF8AEHIAALgBADB9AgAAAAGDAUAAvAEAIYsBAQAAAAGMAQEAugEAIY4BAAC7AY4BIo8BQAC8AQAhAQAAAFwAIAEAAABcACALBAAAvQEAIAYAAL4BACBwAAC4AQAwcQAAXwAQcgAAuAEAMH0CALkBACGDAUAAvAEAIYsBAQC6AQAhjAEBALoBACGOAQAAuwGOASKPAUAAvAEAIQIEAACIAgAgBgAAiQIAIAMAAABfACABAABgADACAABcACADAAAAXwAgAQAAYAAwAgAAXAAgAwAAAF8AIAEAAGAAMAIAAFwAIAgEAACGAgAgBgAAhwIAIH0CAAAAAYMBQAAAAAGLAQEAAAABjAEBAAAAAY4BAAAAjgECjwFAAAAAAQENAABkACAGfQIAAAABgwFAAAAAAYsBAQAAAAGMAQEAAAABjgEAAACOAQKPAUAAAAABAQ0AAGYAMAENAABmADAIBAAA7AEAIAYAAO0BACB9AgDVAQAhgwFAAOMBACGLAQEA4AEAIYwBAQDgAQAhjgEAAOsBjgEijwFAAOMBACECAAAAXAAgDQAAaQAgBn0CANUBACGDAUAA4wEAIYsBAQDgAQAhjAEBAOABACGOAQAA6wGOASKPAUAA4wEAIQIAAABfACANAABrACACAAAAXwAgDQAAawAgAwAAAFwAIBQAAGQAIBUAAGkAIAEAAABcACABAAAAXwAgBQcAAOYBACAaAADnAQAgGwAA6gEAIBwAAOkBACAdAADoAQAgCXAAALQBADBxAAByABByAAC0AQAwfQIAogEAIYMBQACqAQAhiwEBAKcBACGMAQEApwEAIY4BAAC1AY4BIo8BQACqAQAhAwAAAF8AIAEAAHEAMBkAAHIAIAMAAABfACABAABgADACAABcACABAAAADgAgAQAAAA4AIAMAAAAMACABAAANADACAAAOACADAAAADAAgAQAADQAwAgAADgAgAwAAAAwAIAEAAA0AMAIAAA4AIA0FAADlAQAgcwIAAAABfQIAAAABfgEAAAABfwEAAAABgAEBAAAAAYEBAQAAAAGCASAAAAABgwFAAAAAAYQBQAAAAAGFAUAAAAABhgEBAAAAAYcBAQAAAAEBDQAAegAgDHMCAAAAAX0CAAAAAX4BAAAAAX8BAAAAAYABAQAAAAGBAQEAAAABggEgAAAAAYMBQAAAAAGEAUAAAAABhQFAAAAAAYYBAQAAAAGHAQEAAAABAQ0AAHwAMAENAAB8ADANBQAA5AEAIHMCANUBACF9AgDVAQAhfgEA4AEAIX8BAOEBACGAAQEA4QEAIYEBAQDhAQAhggEgAOIBACGDAUAA4wEAIYQBQADjAQAhhQFAAOMBACGGAQEA4QEAIYcBAQDhAQAhAgAAAA4AIA0AAH8AIAxzAgDVAQAhfQIA1QEAIX4BAOABACF_AQDhAQAhgAEBAOEBACGBAQEA4QEAIYIBIADiAQAhgwFAAOMBACGEAUAA4wEAIYUBQADjAQAhhgEBAOEBACGHAQEA4QEAIQIAAAAMACANAACBAQAgAgAAAAwAIA0AAIEBACADAAAADgAgFAAAegAgFQAAfwAgAQAAAA4AIAEAAAAMACAKBwAA2wEAIBoAANwBACAbAADfAQAgHAAA3gEAIB0AAN0BACB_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_wEAMJsBAAD7AQAwnAEAAPwBADCdAQAA_QEAIJ4BAAD-AQAwnwEAAP4BADCgAQAA_gEAMKEBAAD-AQAwogEAAIACADCjAQAAgQIAMAsUAADuAQAwFQAA8wEAMJsBAADvAQAwnAEAAPABADCdAQAA8QEAIJ4BAADyAQAwnwEAAPIBADCgAQAA8gEAMKEBAADyAQAwogEAAPQBADCjAQAA9QEAMAt9AgAAAAF-AQAAAAF_AQAAAAGAAQEAAAABgQEBAAAAAYIBIAAAAAGDAUAAAAABhAFAAAAAAYUBQAAAAAGGAQEAAAABhwEBAAAAAQIAAAAOACAUAAD5AQAgAwAAAA4AIBQAAPkBACAVAAD4AQAgAQ0AANMCADARBQAAyQEAIHAAAMcBADBxAAAMABByAADHAQAwcwIAuQEAIX0CAAAAAX4BALoBACF_AQDCAQAhgAEBAMIBACGBAQEAwgEAIYIBIADIAQAhgwFAALwBACGEAUAAvAEAIYUBQAC8AQAhhgEBAMIBACGHAQEAwgEAIZYBAADGAQAgAgAAAA4AIA0AAPgBACACAAAA9gEAIA0AAPcBACAPcAAA9QEAMHEAAPYBABByAAD1AQAwcwIAuQEAIX0CALkBACF-AQC6AQAhfwEAwgEAIYABAQDCAQAhgQEBAMIBACGCASAAyAEAIYMBQAC8AQAhhAFAALwBACGFAUAAvAEAIYYBAQDCAQAhhwEBAMIBACEPcAAA9QEAMHEAAPYBABByAAD1AQAwcwIAuQEAIX0CALkBACF-AQC6AQAhfwEAwgEAIYABAQDCAQAhgQEBAMIBACGCASAAyAEAIYMBQAC8AQAhhAFAALwBACGFAUAAvAEAIYYBAQDCAQAhhwEBAMIBACELfQIA1QEAIX4BAOABACF_AQDhAQAhgAEBAOEBACGBAQEA4QEAIYIBIADiAQAhgwFAAOMBACGEAUAA4wEAIYUBQADjAQAhhgEBAOEBACGHAQEA4QEAIQt9AgDVAQAhfgEA4AEAIX8BAOEBACGAAQEA4QEAIYEBAQDhAQAhggEgAOIBACGDAUAA4wEAIYQBQADjAQAhhQFAAOMBACGGAQEA4QEAIYcBAQDhAQAhC30CAAAAAX4BAAAAAX8BAAAAAYABAQAAAAGBAQEAAAABggEgAAAAAYMBQAAAAAGEAUAAAAABhQFAAAAAAYYBAQAAAAGHAQEAAAABAgQAANkBACB0AgAAAAECAAAACQAgFAAAhQIAIAMAAAAJACAUAACFAgAgFQAAhAIAIAENAADSAgAwCAQAAMwBACAFAADJAQAgcAAAywEAMHEAAAcAEHIAAMsBADBzAgC5AQAhdAIAuQEAIZcBAADKAQAgAgAAAAkAIA0AAIQCACACAAAAggIAIA0AAIMCACAFcAAAgQIAMHEAAIICABByAACBAgAwcwIAuQEAIXQCALkBACEFcAAAgQIAMHEAAIICABByAACBAgAwcwIAuQEAIXQCALkBACEBdAIA1QEAIQIEAADXAQAgdAIA1QEAIQIEAADZAQAgdAIAAAABBBQAAPoBADCbAQAA-wEAMJ0BAAD9AQAgoQEAAP4BADAEFAAA7gEAMJsBAADvAQAwnQEAAPEBACChAQAA8gEAMAAAAAAAAAAFFAAAygIAIBUAANACACCbAQAAywIAIJwBAADPAgAgoQEAAAEAIAUUAADIAgAgFQAAzQIAIJsBAADJAgAgnAEAAMwCACChAQAALQAgAxQAAMoCACCbAQAAywIAIKEBAAABACADFAAAyAIAIJsBAADJAgAgoQEAAC0AIAAAAAAACxQAAKYCADAVAACqAgAwmwEAAKcCADCcAQAAqAIAMJ0BAACpAgAgngEAAP4BADCfAQAA_gEAMKABAAD-AQAwoQEAAP4BADCiAQAAqwIAMKMBAACBAgAwCxQAAJoCADAVAACfAgAwmwEAAJsCADCcAQAAnAIAMJ0BAACdAgAgngEAAJ4CADCfAQAAngIAMKABAACeAgAwoQEAAJ4CADCiAQAAoAIAMKMBAAChAgAwAgMAAJECACCTAQIAAAABAgAAAAUAIBQAAKUCACADAAAABQAgFAAApQIAIBUAAKQCACABDQAAxwIAMAgDAADPAQAgBAAAzAEAIHAAAM4BADBxAAADABByAADOAQAwdAIAuQEAIZMBAgC5AQAhmAEAAM0BACACAAAABQAgDQAApAIAIAIAAACiAgAgDQAAowIAIAVwAAChAgAwcQAAogIAEHIAAKECADB0AgC5AQAhkwECALkBACEFcAAAoQIAMHEAAKICABByAAChAgAwdAIAuQEAIZMBAgC5AQAhAZMBAgDVAQAhAgMAAI8CACCTAQIA1QEAIQIDAACRAgAgkwECAAAAAQIFAADYAQAgcwIAAAABAgAAAAkAIBQAAK4CACADAAAACQAgFAAArgIAIBUAAK0CACABDQAAxgIAMAIAAAAJACANAACtAgAgAgAAAIICACANAACsAgAgAXMCANUBACECBQAA1gEAIHMCANUBACECBQAA2AEAIHMCAAAAAQQUAACmAgAwmwEAAKcCADCdAQAAqQIAIKEBAAD-AQAwBBQAAJoCADCbAQAAmwIAMJ0BAACdAgAgoQEAAJ4CADAAAAAAAAALFAAAuAIAMBUAALwCADCbAQAAuQIAMJwBAAC6AgAwnQEAALsCACCeAQAAngIAMJ8BAACeAgAwoAEAAJ4CADChAQAAngIAMKIBAAC9AgAwowEAAKECADACBAAAkgIAIHQCAAAAAQIAAAAFACAUAADAAgAgAwAAAAUAIBQAAMACACAVAAC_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-FSs_AyxAAy1BCi5EFi9FHDBGAjFHAjJIAjNJAjRKAjVMAjZOCjdPHThRAjlTCjpUHjtVAjxWAj1XCj5aHz9bJUBdBUFeBUJhBUNiBURjBUVlBUZnCkdoJkhqBUlsCkptJ0tuBUxvBU1wCk5zKE90LlB1BlF2BlJ3BlN4BlR5BlV7BlZ9Cld-L1iAAQZZggEKWoMBMFuEAQZchQEGXYYBCl6JATFfigE3YIsBBGGMAQRijQEEY44BBGSPAQRlkQEEZpMBCmeUATholgEEaZgBCmqZATlrmgEEbJsBBG2cAQpunwE6b6ABQA"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer: Buffer2 } = await import("buffer");
  const wasmArray = Buffer2.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
var prismaNamespace_exports = {};
__export(prismaNamespace_exports, {
  AnyNull: () => AnyNull2,
  DbNull: () => DbNull2,
  Decimal: () => Decimal2,
  JsonNull: () => JsonNull2,
  ModelName: () => ModelName,
  NullTypes: () => NullTypes2,
  NullsOrder: () => NullsOrder,
  PermissionScalarFieldEnum: () => PermissionScalarFieldEnum,
  PrismaClientInitializationError: () => PrismaClientInitializationError2,
  PrismaClientKnownRequestError: () => PrismaClientKnownRequestError2,
  PrismaClientRustPanicError: () => PrismaClientRustPanicError2,
  PrismaClientUnknownRequestError: () => PrismaClientUnknownRequestError2,
  PrismaClientValidationError: () => PrismaClientValidationError2,
  QueryMode: () => QueryMode,
  RolePermissionScalarFieldEnum: () => RolePermissionScalarFieldEnum,
  RoleScalarFieldEnum: () => RoleScalarFieldEnum,
  SortOrder: () => SortOrder,
  Sql: () => Sql2,
  TransactionIsolationLevel: () => TransactionIsolationLevel,
  UserRoleScalarFieldEnum: () => UserRoleScalarFieldEnum,
  UserScalarFieldEnum: () => UserScalarFieldEnum,
  UserSessionScalarFieldEnum: () => UserSessionScalarFieldEnum,
  defineExtension: () => defineExtension,
  empty: () => empty2,
  getExtensionContext: () => getExtensionContext,
  join: () => join2,
  prismaVersion: () => prismaVersion,
  raw: () => raw2,
  sql: () => sql
});
var runtime2 = __toESM(require("@prisma/client/runtime/client"));
var PrismaClientKnownRequestError2 = runtime2.PrismaClientKnownRequestError;
var PrismaClientUnknownRequestError2 = runtime2.PrismaClientUnknownRequestError;
var PrismaClientRustPanicError2 = runtime2.PrismaClientRustPanicError;
var PrismaClientInitializationError2 = runtime2.PrismaClientInitializationError;
var PrismaClientValidationError2 = runtime2.PrismaClientValidationError;
var sql = runtime2.sqltag;
var empty2 = runtime2.empty;
var join2 = runtime2.join;
var raw2 = runtime2.raw;
var Sql2 = runtime2.Sql;
var Decimal2 = runtime2.Decimal;
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var prismaVersion = {
  client: "7.8.0",
  engine: "3c6e192761c0362d496ed980de936e2f3cebcd3a"
};
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var DbNull2 = runtime2.DbNull;
var JsonNull2 = runtime2.JsonNull;
var AnyNull2 = runtime2.AnyNull;
var ModelName = {
  Permission: "Permission",
  Role: "Role",
  RolePermission: "RolePermission",
  User: "User",
  UserSession: "UserSession",
  UserRole: "UserRole"
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var PermissionScalarFieldEnum = {
  id: "id",
  name: "name",
  description: "description",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var RoleScalarFieldEnum = {
  id: "id",
  name: "name",
  description: "description",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var RolePermissionScalarFieldEnum = {
  permissionId: "permissionId",
  roleId: "roleId"
};
var UserScalarFieldEnum = {
  id: "id",
  email: "email",
  password: "password",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var UserSessionScalarFieldEnum = {
  id: "id",
  userId: "userId",
  refreshTokenHash: "refreshTokenHash",
  deviceId: "deviceId",
  userAgent: "userAgent",
  ipAddress: "ipAddress",
  isRevoked: "isRevoked",
  createdAt: "createdAt",
  lastActiveAt: "lastActiveAt",
  expiresAt: "expiresAt",
  rotatedFrom: "rotatedFrom",
  replacedBy: "replacedBy"
};
var UserRoleScalarFieldEnum = {
  userId: "userId",
  roleId: "roleId"
};
var SortOrder = {
  asc: "asc",
  desc: "desc"
};
var QueryMode = {
  default: "default",
  insensitive: "insensitive"
};
var NullsOrder = {
  first: "first",
  last: "last"
};
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/client.ts
globalThis["__dirname"] = path.dirname((0, import_node_url.fileURLToPath)(importMetaUrl));
var PrismaClient = getPrismaClientClass();

// config/constants.ts
var BASE_URL = process.env.BASE_URL;
var BASE_PATH = process.env.BASE_PATH;
var JWT_SECRET = process.env.JWT_SECRET;
var DATABASE_URL = process.env.DATABASE_URL;
var IS_DEVELOPMENT = process.env.MODE === "development";
var IS_TEST = process.env.MODE === "test";
var IS_PRODUCTION = process.env.MODE === "production";

// database/prisma.ts
var prisma = new PrismaClient({
  adapter: new import_adapter_pg.PrismaPg({ connectionString: DATABASE_URL })
});
var prisma_default = prisma;

// modules/auth/auth.service.ts
var hashToken = (token) => import_crypto.default.createHash("sha256").update(token).digest("hex");
var jwtGenerate = ({ id, email }) => {
  const accessToken = import_jsonwebtoken.default.sign({ id, email }, JWT_SECRET, { expiresIn: "20s" });
  return accessToken;
};
var jwtRefreshTokenGenerate = ({ id, email }) => {
  const refreshToken2 = import_jsonwebtoken.default.sign({ id, email }, JWT_SECRET, { expiresIn: "7d" });
  return refreshToken2;
};
var validateCredentials = async (email, password) => {
  const user = await prisma_default.user.findUnique({ where: { email } });
  if (!user || !await import_bcrypt.default.compare(password, user.password))
    throw new AppError(401, "", "Invalid email or password");
  if (user.status === "inactive")
    throw new AppError(403, "", "Account is disabled");
  return user;
};
var loginService = async (req) => {
  const { email, password } = req.body;
  const userAgent = req.headers["user-agent"];
  const user = await validateCredentials(email, password);
  const accessToken = jwtGenerate(user);
  const refreshToken2 = jwtRefreshTokenGenerate(user);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3);
  const tokenHash = hashToken(refreshToken2);
  const existingSession = await prisma_default.userSession.findFirst({
    where: { userId: user.id, userAgent, isRevoked: false }
  });
  if (existingSession) {
    await prisma_default.userSession.update({
      where: { id: existingSession.id },
      data: {
        refreshTokenHash: tokenHash,
        ipAddress: req.ip,
        expiresAt,
        lastActiveAt: /* @__PURE__ */ new Date(),
        rotatedFrom: null,
        replacedBy: null
      }
    });
  } else {
    await prisma_default.userSession.create({
      data: {
        userId: user.id,
        refreshTokenHash: tokenHash,
        userAgent,
        ipAddress: req.ip,
        expiresAt
      }
    });
  }
  return { accessToken, refreshToken: refreshToken2 };
};
var refreshTokenService = async (req) => {
  const { refreshToken: refreshToken2 } = req.body;
  const userAgent = req.headers["user-agent"];
  try {
    import_jsonwebtoken.default.verify(refreshToken2, JWT_SECRET);
  } catch (err) {
    if (err instanceof import_jsonwebtoken.default.TokenExpiredError) {
      throw new AppError(401, "", "Refresh token has expired");
    }
    throw new AppError(401, "", "Invalid refresh token");
  }
  const tokenHash = hashToken(refreshToken2);
  const session = await prisma_default.userSession.findFirst({
    where: {
      refreshTokenHash: tokenHash,
      userAgent
    }
  });
  if (!session) throw new AppError(401, "", "Invalid refresh token");
  if (session.isRevoked) {
    await prisma_default.userSession.updateMany({
      where: { userId: session.userId, isRevoked: false },
      data: { isRevoked: true }
    });
    throw new AppError(401, "", "Refresh token reuse detected");
  }
  if (session.expiresAt < /* @__PURE__ */ new Date()) {
    throw new AppError(401, "", "Refresh token has expired");
  }
  const user = await prisma_default.user.findUniqueOrThrow({
    where: { id: session.userId }
  });
  if (user.status === "inactive") {
    await prisma_default.userSession.update({
      where: { id: session.id },
      data: { isRevoked: true }
    });
    throw new AppError(403, "", "Account is disabled");
  }
  const accessToken = jwtGenerate(user);
  const newRefreshToken = jwtRefreshTokenGenerate(user);
  const newTokenHash = hashToken(newRefreshToken);
  await prisma_default.$transaction([
    prisma_default.userSession.update({
      where: { id: session.id },
      data: { isRevoked: true, replacedBy: newTokenHash }
    }),
    prisma_default.userSession.create({
      data: {
        userId: user.id,
        refreshTokenHash: newTokenHash,
        userAgent: req.headers["user-agent"],
        ipAddress: req.ip,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3),
        rotatedFrom: tokenHash
      }
    })
  ]);
  return { accessToken, refreshToken: newRefreshToken };
};
var registerService = async ({ email, password }) => {
  const passwordHash = await import_bcrypt.default.hash(password, 10);
  try {
    return await prisma_default.user.create({
      data: { email, password: passwordHash }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new AppError(409, "2002", "Email already in use");
    }
    throw error;
  }
};
var createRoleService = async ({
  name,
  description
}) => {
  try {
    return await prisma_default.role.create({ data: { name, description } });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new AppError(409, "2002", "Role name already exists");
    }
    throw error;
  }
};
var createPermissionService = async ({
  name,
  description
}) => {
  try {
    return await prisma_default.permission.create({ data: { name, description } });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new AppError(409, "2002", "Permission name already exists");
    }
    throw error;
  }
};
var logoutService = async (refreshToken2) => {
  const tokenHash = hashToken(refreshToken2);
  const session = await prisma_default.userSession.findFirst({
    where: { refreshTokenHash: tokenHash }
  });
  if (!session || session.isRevoked) {
    throw new AppError(401, "", "Invalid refresh token");
  }
  await prisma_default.userSession.update({
    where: { id: session.id },
    data: { isRevoked: true }
  });
};

// modules/auth/auth.controller.ts
var login = async (req, res) => {
  const result = await loginService(req);
  res.json(result);
};
var refreshToken = async (req, res) => {
  const result = await refreshTokenService(req);
  res.json(result);
};
var register = async (req, res) => {
  const result = await registerService(req.body);
  res.status(201).json(result);
};
var createRole = async (req, res) => {
  const result = await createRoleService(req.body);
  res.status(201).json(result);
};
var createPermission = async (req, res) => {
  const result = await createPermissionService(req.body);
  res.status(201).json(result);
};
var logout = async (req, res) => {
  await logoutService(req.body.refreshToken);
  res.json({ message: "Logged out successfully" });
};

// middlewares/validateBody.ts
var validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ errors: result.error.issues.map((i) => i.message) });
    return;
  }
  req.body = result.data;
  next();
};

// utils/asyncHandler.ts
var asyncHandler = (fn) => (req, res, next) => {
  fn(req, res, next).catch(next);
};

// modules/auth/schema.ts
var import_zod = require("zod");
var loginSchema = import_zod.z.object({
  email: import_zod.z.email({
    error: (issue) => issue.input == null ? "Email is required" : "Invalid email format"
  }).trim().toLowerCase(),
  password: import_zod.z.string({ message: "Password is required" }).min(6, { message: "Password must be at least 6 characters" }).max(72, { message: "Password too long" })
});
var refreshTokenSchema = import_zod.z.object({
  refreshToken: import_zod.z.string({ message: "refreshToken is required" })
});
var registerSchema = loginSchema;
var createRoleSchema = import_zod.z.object({
  name: import_zod.z.string({ message: "Name is required" }),
  description: import_zod.z.string().optional()
});
var createPermissionSchema = createRoleSchema;

// modules/auth/auth.router.ts
var router = (0, import_express.Router)();
router.post("/login", validateBody(loginSchema), asyncHandler(login));
router.post(
  "/refresh-token",
  validateBody(refreshTokenSchema),
  asyncHandler(refreshToken)
);
router.post(
  "/logout",
  validateBody(refreshTokenSchema),
  asyncHandler(logout)
);
router.post("/register", validateBody(registerSchema), asyncHandler(register));
router.post(
  "/create-role",
  validateBody(createRoleSchema),
  asyncHandler(createRole)
);
router.post(
  "/create-permission",
  validateBody(createPermissionSchema),
  asyncHandler(createPermission)
);
var auth_router_default = router;

// middlewares/authenticate.ts
var import_jsonwebtoken2 = __toESM(require("jsonwebtoken"));
var JWT_SECRET2 = process.env.JWT_SECRET ?? "secret";
var authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  const token = authHeader.slice(7);
  try {
    const payload = import_jsonwebtoken2.default.verify(token, JWT_SECRET2);
    req.user = { id: payload.id, email: payload.email };
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// modules/user/user.router.ts
var import_express2 = require("express");

// modules/user/user.service.ts
var getUserById = async (userId) => {
  return prisma_default.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true }
  });
};

// modules/user/user.controller.ts
var getProfile = async (req, res) => {
  const userId = req.user.id;
  const user = await getUserById(userId);
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json(user);
};

// modules/user/user.router.ts
var router2 = (0, import_express2.Router)();
router2.get("/", getProfile);
var user_router_default = router2;

// router/index.ts
var router3 = (0, import_express3.Router)();
router3.use("/auth", auth_router_default);
router3.use("/users", authenticate, user_router_default);
var router_default = router3;

// app.ts
var app = (0, import_express4.default)();
app.use((0, import_cors.default)());
app.use(import_express4.default.json());
app.use(import_express4.default.urlencoded({ extended: true }));
app.use(requestLogger);
app.use("/api", router_default);
app.use(errorHandler);
var app_default = app;

// server.ts
var PORT = 8e3;
app_default.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
