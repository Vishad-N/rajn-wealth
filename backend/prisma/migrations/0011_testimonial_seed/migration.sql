-- AlterTable: a review photo can also be a static site file (e.g. /reviews/x.webp) instead of an uploaded one
ALTER TABLE "Testimonial" ADD COLUMN "photoUrl" TEXT;

-- Intentionally no seed data: Rajn Wealth starts with an empty database.
-- Content is added from the admin screens.
SELECT 1;
