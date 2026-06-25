CREATE TYPE "AnimalSex" AS ENUM ('MALE', 'FEMALE', 'UNKNOWN');

ALTER TABLE "animals" ADD COLUMN "sex" "AnimalSex";
