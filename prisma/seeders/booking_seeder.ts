import { prisma } from '../../src/lib/prisma.ts';

type BookingPlan = {
  slotIndex: number;
  taskTitle: string;
};

const breakSlots = [4, 8, 12]; // 10:00, 12:00 and 14:00 are kept free

const bookingsPlan: BookingPlan[] = [
  { slotIndex: 0, taskTitle: 'Plein vegen' },
  { slotIndex: 1, taskTitle: 'Stoelen stapelen' },
  { slotIndex: 2, taskTitle: 'Speeltoestellen controleren' },
  { slotIndex: 3, taskTitle: 'EHBO-koffer aanvullen' },
  { slotIndex: 5, taskTitle: 'Waterpunten schoonmaken' },
  { slotIndex: 6, taskTitle: 'Decoraties ophangen' },
  { slotIndex: 7, taskTitle: 'Schminktafel voorbereiden' },
  { slotIndex: 9, taskTitle: 'Geluidstest uitvoeren' },
  { slotIndex: 10, taskTitle: 'Infobalie inrichten' },
  { slotIndex: 11, taskTitle: 'Vrijwilligers inchecken' },
  { slotIndex: 13, taskTitle: 'Routebegeleiding instrueren' },
  { slotIndex: 14, taskTitle: 'Afval scheiden en afvoeren' },
  { slotIndex: 15, taskTitle: 'Evaluatie voorbereiden' },
];

export async function seedBookings(): Promise<number> {
  await prisma.booking.deleteMany();

  const day = await prisma.day.findFirst({
    orderBy: { date: 'asc' },
  });

  if (!day) {
    throw new Error('Days must be seeded before bookings.');
  }

  const [tasks, timeSlots] = await Promise.all([
    prisma.task.findMany(),
    prisma.timeSlot.findMany(),
  ]);

  const bookingsData = bookingsPlan
    .filter((booking) => !breakSlots.includes(booking.slotIndex))
    .map((booking) => {
      const task = tasks.find(({ title }) => title === booking.taskTitle);
      const timeSlot = timeSlots.find(({ slot_index }) => slot_index === booking.slotIndex);

      if (!task) {
        throw new Error(`Missing task "${booking.taskTitle}" for booking.`);
      }

      if (!timeSlot) {
        throw new Error(`Missing timeslot at index ${booking.slotIndex} for booking.`);
      }

      return {
        dayDate: day.date,
        taskId: task.id,
        timeSlotId: timeSlot.id,
      };
    });

  const createMany = await prisma.booking.createMany({
    data: bookingsData,
  });

  return createMany.count;
}
