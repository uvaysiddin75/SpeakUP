/**
 * SpeakUp seed: admin user, skill content and the hand-written A1 grammar.
 */
import { CefrCode, PrismaClient, Role } from "@prisma/client";
import { publishGrammar } from "../src/services/publish-grammar";
import { publishTexts } from "../src/services/publish-texts";
import { seedSkillContent } from "./seed-skills";

const prisma = new PrismaClient();

async function seedAdmin() {
  const passwordHash =
    "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"; // "password" placeholder for Stage 4

  await prisma.user.upsert({
    where: { email: "admin@speakup.local" },
    update: {},
    create: {
      id: "user_admin_speakup",
      username: "admin",
      email: "admin@speakup.local",
      passwordHash,
      role: Role.ADMIN,
      currentLevel: CefrCode.A1,
      settings: {
        create: {
          language: "en",
          theme: "system",
        },
      },
    },
  });
}

async function main() {
  await seedAdmin();
  console.log("✓ admin user");
  console.table(await seedSkillContent(prisma));
  console.table(await publishGrammar(prisma));
  console.table(await publishTexts(prisma));
  console.log("✅ Seed completed");
}

main()
  .catch((error) => {
    console.error("\n❌ Seed failed");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
