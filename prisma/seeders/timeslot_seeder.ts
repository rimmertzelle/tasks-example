import { prisma } from '../../src/lib/prisma.ts';

interface Task {
  id?: number;
  title: string;
  description: string;
  timeslot: string;
  status: string;
}

const tasks = [
  {
    title: 'Plein vegen',
    description: 'Veeg alle bladeren en zwerfvuil van het plein.',
    timeslot: '08:00-08:30',
    status: 'Nog niet gestart'
  },
  {
    title: 'Stoelen stapelen',
    description: 'Zet alle losse stoelen in stapels van vijf langs de muur.',
    timeslot: '08:30-09:00',
    status: 'Nog niet gestart'
  },
  {
    title: 'Speeltoestellen controleren',
    description: 'Controleer schroeven en veiligheidsmatten bij de speeltoestellen.',
    timeslot: '09:00-09:30',
    status: 'In uitvoering'
  },
  {
    title: 'EHBO-koffer aanvullen',
    description: 'Controleer verband, pleisters en ontsmettingsmiddel en vul aan.',
    timeslot: '09:30-10:00',
    status: 'Nog niet gestart'
  },
  {
    title: 'Fietsenstalling opruimen',
    description: 'Verwijder achtergelaten fietsen en maak de looppaden vrij.',
    timeslot: '10:00-10:30',
    status: 'Nog niet gestart'
  },
  {
    title: 'Waterpunten schoonmaken',
    description: 'Reinig de kranen en controleer of de filters vervangen moeten worden.',
    timeslot: '10:30-11:00',
    status: 'Nog niet gestart'
  },
  {
    title: 'Decoraties ophangen',
    description: 'Bevestig vlaggenlijnen en posters bij de entree.',
    timeslot: '11:00-11:30',
    status: 'Nog niet gestart'
  },
  {
    title: 'Schminktafel voorbereiden',
    description: 'Zet spiegels neer, reinig penselen en leg kleuren klaar.',
    timeslot: '11:30-12:00',
    status: 'Nog niet gestart'
  },
  {
    title: 'Lunchpakketten verdelen',
    description: 'Pak per team de lunchzakjes en breng ze naar de vergaderruimte.',
    timeslot: '12:00-12:30',
    status: 'Nog niet gestart'
  },
  {
    title: 'Afval scheiden en afvoeren',
    description: 'Leeg prullenbakken, scheid plastic en papier en zet containers bij de laadplaats.',
    timeslot: '15:00-15:30',
    status: 'Afgerond'
  }
]

export async function seedTasks(): Promise<number> {
  const existingCount = await prisma.task.count();

  if (existingCount > 0) {
    await prisma.task.deleteMany();
  }

  const createMany = await prisma.task.createMany({
    data: tasks as Task[],
  });
  return createMany.count;
}
