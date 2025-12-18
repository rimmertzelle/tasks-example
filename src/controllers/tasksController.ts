import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.ts'

type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
};

/**
 * Interface for the response object
 */
interface GenericResponse {
  meta: {
    count: number
    title: string
    url: string
  },
  data: Task[]
}

/**
 * Function to get all appointments
 * @param req {Request} - The Request object
 * @param res {Response} - The Response object
 * @returns {Promise<void>}
 */
export async function getTasks(req: Request, res: Response): Promise<void> {
  console.log('GET /api/v1/tasks called');

  const tasks = await prisma.task.findMany();

  res.status(200).json({
    meta: {
      count: tasks.length,
      title: 'List of all tasks',
      url: req.originalUrl
    },
    data: tasks
  } as GenericResponse);
}
