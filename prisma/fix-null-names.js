import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const db = new PrismaClient({ adapter });

async function main() {
  // Find users whose name has a null/blank last-name artifact
  const users = await db.user.findMany({
    where: {
      OR: [
        { name: { endsWith: " null" } },
        { name: { endsWith: " undefined" } },
      ],
    },
    select: { id: true, name: true },
  });

  if (users.length === 0) {
    console.log("✅  No names needing repair.");
    return;
  }

  for (const u of users) {
    const fixed = u.name.replace(/\s+(null|undefined)$/i, "").trim();
    await db.user.update({ where: { id: u.id }, data: { name: fixed } });
    console.log(`✅  "${u.name}" → "${fixed}"`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
