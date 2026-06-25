CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');
CREATE TYPE "AnimalStatus" AS ENUM ('AVAILABLE', 'ADOPTED', 'IN_TREATMENT');
CREATE TYPE "AdoptionStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');
CREATE TYPE "RescueStatus" AS ENUM ('OPEN', 'RESCUED', 'CANCELED');

CREATE TABLE "users" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "password" TEXT NOT NULL,
  "role" "Role" NOT NULL DEFAULT 'USER',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "animals" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "species" TEXT NOT NULL,
  "breed" TEXT,
  "age" INTEGER,
  "size" TEXT NOT NULL,
  "description" TEXT,
  "status" "AnimalStatus" NOT NULL,
  "imageUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "animals_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "adoption_requests" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "animalId" TEXT NOT NULL,
  "message" TEXT,
  "status" "AdoptionStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "adoption_requests_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "rescue_reports" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "status" "RescueStatus" NOT NULL DEFAULT 'OPEN',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "rescue_reports_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX "adoption_requests_userId_animalId_key" ON "adoption_requests"("userId", "animalId");

ALTER TABLE "adoption_requests"
  ADD CONSTRAINT "adoption_requests_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "adoption_requests"
  ADD CONSTRAINT "adoption_requests_animalId_fkey"
  FOREIGN KEY ("animalId") REFERENCES "animals"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "rescue_reports"
  ADD CONSTRAINT "rescue_reports_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
