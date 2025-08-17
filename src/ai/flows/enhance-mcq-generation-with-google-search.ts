'use server';

/**
 * @fileOverview A flow to generate MCQs with Google Search augmentation.
 *
 * - generateMcqsWithSearch - A function that generates MCQs using AI and Google Search.
 * - GenerateMcqsWithSearchInput - The input type for the generateMcqsWithSearch function.
 * - GenerateMcqsWithSearchOutput - The return type for the generateMcqsWithSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMcqsWithSearchInputSchema = z.object({
  topic: z.string().describe('The topic to generate MCQs for.'),
  numQuestions: z.number().describe('The number of MCQs to generate.'),
  useGoogleSearch: z.boolean().describe('Whether to augment the AI MCQ generation with Google Search results.'),
});
export type GenerateMcqsWithSearchInput = z.infer<typeof GenerateMcqsWithSearchInputSchema>;

const GenerateMcqsWithSearchOutputSchema = z.object({
  mcqs: z.array(z.string()).describe('The generated MCQs.'),
});
export type GenerateMcqsWithSearchOutput = z.infer<typeof GenerateMcqsWithSearchOutputSchema>;

export async function generateMcqsWithSearch(input: GenerateMcqsWithSearchInput): Promise<GenerateMcqsWithSearchOutput> {
  return generateMcqsWithSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMcqsWithSearchPrompt',
  input: {schema: GenerateMcqsWithSearchInputSchema},
  output: {schema: GenerateMcqsWithSearchOutputSchema},
  prompt: `You are an expert in generating multiple-choice questions (MCQs) for various topics.

  Generate {{numQuestions}} MCQs for the topic: {{topic}}.

  {{#if useGoogleSearch}}
  Augment the MCQ generation process with relevant information obtained from Google Search.
  {{~/if}}

  Ensure that the generated MCQs are accurate, relevant, and challenging.
  Return the MCQs in an array of strings.
  `,
});

const generateMcqsWithSearchFlow = ai.defineFlow(
  {
    name: 'generateMcqsWithSearchFlow',
    inputSchema: GenerateMcqsWithSearchInputSchema,
    outputSchema: GenerateMcqsWithSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
