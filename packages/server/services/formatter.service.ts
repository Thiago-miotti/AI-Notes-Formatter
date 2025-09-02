import { llmClient } from '../llm/client';
import template from '../llm/prompts/formatterInstructions.txt';

type FormatterResponse = {
   message: string;
};

export const formatterService = {
   async sendMessage(prompt: string): Promise<FormatterResponse> {
      const response = await llmClient.generateFormatedNote({
         model: 'gpt-4o-mini',
         instructions: template,
         prompt,
         temperature: 0.2,
         maxTokens: 500,
      });

      return { message: response.message };
   },
};
