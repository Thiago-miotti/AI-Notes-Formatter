import type { Request, Response } from 'express';
import express from 'express';
import { formatterController } from './controllers/formatter.controller';

const router = express.Router();

router.get('/', (req: Request, res: Response) => {
   res.send('Hello world!');
});

router.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello world!' });
});

router.post('/api/formatter', formatterController.sendMessage);

export default router;
