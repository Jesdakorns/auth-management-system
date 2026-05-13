-- CreateIndex
CREATE UNIQUE INDEX "user_session_userId_device_id_key" ON "user_session"("userId", "device_id");
