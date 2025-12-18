import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.ts'

/**
 * Interface for the response object
 */
interface GenericResponse {
  meta: {
    count: number
    title: string
    url: string
  },
  data: string[]
}

/**
 * Function to get all appointments
 * @param req {Request} - The Request object
 * @param res {Response} - The Response object
 * @returns {Promise<void>}
 */
export async function getTasks(req: Request, res: Response): Promise<void> {
  console.log('GET /api/v1/appointments called');
  res.status(200).json({
    meta: {
      count: 0,
      title: 'List of all tasks',
      url: req.originalUrl
    },
    data: []
  } as GenericResponse);
}
