import { PrismaClient } from "@prisma/client";
import { expect, test } from "vitest";

test("connects to the test database", async () => {
  const url = process.env.TEST_DATABASE_URL;
  const developmentUrl = process.env.DATABASE_URL;
  if (!url || !developmentUrl || new URL(url).pathname === new URL(developmentUrl).pathname) {
    throw new Error("Set TEST_DATABASE_URL to a separate test database.");
  }

  const prisma = new PrismaClient({ datasourceUrl: url });
  try {
    const result = await prisma.$queryRaw<Array<{ value: number }>>`SELECT 1::int AS value`;
    expect(result).toEqual([{ value: 1 }]);
  } finally {
    await prisma.$disconnect();
  }
});
