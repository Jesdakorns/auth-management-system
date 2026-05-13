/*
  Warnings:

  - You are about to drop the column `device_id` on the `user_session` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "user_session_userId_device_id_key";

-- AlterTable
ALTER TABLE "user_session" DROP COLUMN "device_id";
