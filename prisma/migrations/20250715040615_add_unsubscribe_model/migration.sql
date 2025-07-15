-- CreateTable
CREATE TABLE "unsubscribes" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "custom_reason" TEXT,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "source" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "unsubscribes_email_idx" ON "unsubscribes"("email");

-- CreateIndex
CREATE INDEX "unsubscribes_created_at_idx" ON "unsubscribes"("created_at");
