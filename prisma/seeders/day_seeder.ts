import { prisma } from '../../src/lib/prisma.ts';

const days = [
  { date: new Date('2024-06-15T00:00:00.000Z') },
  { date: new Date('2024-06-16T00:00:00.000Z') },
];

export async function seedDays(): Promise<number> {
  await prisma.day.deleteMany();

  const createMany = await prisma.day.createMany({
    data: days,
  });

  return createMany.count;
}
