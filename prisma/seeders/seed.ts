import { prisma } from '../../src/lib/prisma.ts';
import { seedBookings } from './booking_seeder.ts';
import { seedDays } from './day_seeder.ts';
import { seedTasks } from './task_seeder.ts';
import { seedTimeSlots } from './timeslot_seeder.ts';

const load = async (): Promise<void> => {
  try {
    // Clear dependent data first to avoid foreign key conflicts when reseeding
    await prisma.booking.deleteMany();

    const tasksCount = await seedTasks();
    const dayCount = await seedDays();
    const timeSlotCount = await seedTimeSlots();
    const bookingCount = await seedBookings();

    console.log(
      `Seeded ${tasksCount} tasks, ${dayCount} day(s), ${timeSlotCount} timeslots and ${bookingCount} bookings.`,
    );
  } catch (e) {
    console.error(e);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

load();
