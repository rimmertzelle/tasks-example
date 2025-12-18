import Express, { Router } from 'express';
const router: Router = Express.Router();
import Cors from 'cors';
import { getTasks } from '../controllers/tasksController.ts';

const currentApiVersion: string = 'v1';
const apiSlug: string = '/api/' + currentApiVersion;

router.get(`${apiSlug}/`, Cors(), getTasks);



export default router;
