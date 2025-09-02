import type { Request, Response } from 'express';
import z from 'zod';
import { formatterService } from '../services/formatter.service';

const chatSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, 'Prompt is required.')
      .max(10000, 'Prompt is too long (Max is 10000 characters)'),
});

export const formatterController = {
   async sendMessage(req: Request, res: Response) {
      const parseResult = chatSchema.safeParse(req.body);

      if (!parseResult.success) {
         res.status(400).json(parseResult.error.format());
         return;
      }

      try {
         const { prompt } = req.body;
         const response = await formatterService.sendMessage(prompt);

         res.json({ message: response.message });
      } catch (error) {
         res.status(500).json({ error: 'Failed to generate a response.' });
      }
   },
};
