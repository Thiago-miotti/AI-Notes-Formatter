import OpenAI from 'openai';

const openAiClient = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

type GenerateTextOptions = {
   model?: string;
   prompt: string;
   instructions?: string;
   temperature?: number;
   maxTokens?: number;
   previousResponseId?: string;
};

type GenerateTextResult = {
   message: string;
};

export const llmClient = {
   async generateFormatedNote({
      model = 'gpt-4.1',
      prompt,
      temperature = 0.2,
      maxTokens = 300,
      instructions,
      previousResponseId,
   }: GenerateTextOptions): Promise<GenerateTextResult> {
      const response = await openAiClient.responses.create({
         model,
         input: prompt,
         temperature,
         max_output_tokens: maxTokens,
         instructions,
         previous_response_id: previousResponseId,
      });

      return {
         message: response.output_text,
      };
   },
};
