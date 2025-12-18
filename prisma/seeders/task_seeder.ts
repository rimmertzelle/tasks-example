import { prisma } from '../../src/lib/prisma.ts';

type TaskSeed = {
  title: string;
  description: string;
  status?: string;
};

const tasks: TaskSeed[] = [
  {
    title: 'Plein vegen',
    description: 'Veeg alle bladeren en zwerfvuil van het plein.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Stoelen stapelen',
    description: 'Zet alle losse stoelen in stapels van vijf langs de muur.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Speeltoestellen controleren',
    description: 'Controleer schroeven en veiligheidsmatten bij de speeltoestellen.',
    status: 'In uitvoering'
  },
  {
    title: 'EHBO-koffer aanvullen',
    description: 'Controleer verband, pleisters en ontsmettingsmiddel en vul aan.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Waterpunten schoonmaken',
    description: 'Reinig de kranen en controleer of de filters vervangen moeten worden.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Decoraties ophangen',
    description: 'Bevestig vlaggenlijnen en posters bij de entree.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Schminktafel voorbereiden',
    description: 'Zet spiegels neer, reinig penselen en leg kleuren klaar.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Geluidstest uitvoeren',
    description: 'Plaats speakers en loop een korte soundcheck met de microfoons.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Infobalie inrichten',
    description: 'Zet borden neer, leg programmaboekjes klaar en test de scanners.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Vrijwilligers inchecken',
    description: 'Ontvang de teams bij de ingang en koppel badges aan hun namen.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Routebegeleiding instrueren',
    description: 'Loop de belangrijkste routes na en hang extra bewegwijzering op.',
    status: 'Nog niet gestart'
  },
  {
    title: 'Afval scheiden en afvoeren',
    description: 'Leeg prullenbakken, scheid plastic en papier en zet containers bij de laadplaats.',
    status: 'Afgerond'
  },
  {
    title: 'Evaluatie voorbereiden',
    description: 'Noteer feedbackpunten en verzamel statistieken voor de nabespreking.',
    status: 'Nog niet gestart'
  }
];

export async function seedTasks(): Promise<number> {
  await prisma.task.deleteMany();

  const createMany = await prisma.task.createMany({
    data: tasks,
  });
  return createMany.count;
}
