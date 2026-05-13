/*
  Warnings:

  - You are about to drop the column `createdAt` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `deviceId` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `expiresAt` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `ipAddress` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `isRevoked` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `lastActiveAt` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `refreshTokenHash` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `replacedBy` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `rotatedFrom` on the `user_session` table. All the data in the column will be lost.
  - You are about to drop the column `userAgent` on the `user_session` table. All the data in the column will be lost.
  - Added the required column `expires_at` to the `user_session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `refresh_token_hash` to the `user_session` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user_session" DROP COLUMN "createdAt",
DROP COLUMN "deviceId",
DROP COLUMN "expiresAt",
DROP COLUMN "ipAddress",
DROP COLUMN "isRevoked",
DROP COLUMN "lastActiveAt",
DROP COLUMN "refreshTokenHash",
DROP COLUMN "replacedBy",
DROP COLUMN "rotatedFrom",
DROP COLUMN "userAgent",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "device_id" TEXT,
ADD COLUMN     "expires_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "ip_address" TEXT,
ADD COLUMN     "is_revoked" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "last_active_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "refresh_token_hash" TEXT NOT NULL,
ADD COLUMN     "replaced_by" TEXT,
ADD COLUMN     "rotated_from" TEXT,
ADD COLUMN     "user_agent" TEXT;
