import { prisma } from '../../src/lib/prisma.ts';

const BASE_DAY = new Date('2024-06-15T00:00:00.000Z');
const TOTAL_SLOTS = 24;
const SLOT_DURATION_MINUTES = 30;
const START_HOUR = 8;

const buildSlots = () => {
  return Array.from({ length: TOTAL_SLOTS }, (_, index) => {
    const start = new Date(BASE_DAY);
    start.setUTCHours(START_HOUR + Math.floor(index / 2), (index % 2) * SLOT_DURATION_MINUTES, 0, 0);

    const end = new Date(start);
    end.setUTCMinutes(end.getUTCMinutes() + SLOT_DURATION_MINUTES);

    return {
      slot_index: index,
      startTime: start,
      endTime: end,
    };
  });
};

export async function seedTimeSlots(): Promise<number> {
  await prisma.timeSlot.deleteMany();

  const slots = buildSlots();
  const createMany = await prisma.timeSlot.createMany({
    data: slots,
  });
  return createMany.count;
}
