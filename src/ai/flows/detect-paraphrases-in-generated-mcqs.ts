'use server';

/**
 * @fileOverview Detects paraphrases in AI-generated MCQs to prevent duplicate questions.
 *
 * - detectParaphrases - A function that detects paraphrases in a list of MCQs.
 * - DetectParaphrasesInput - The input type for the detectParaphrases function.
 * - DetectParaphrasesOutput - The return type for the detectParaphrases function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const McqSchema = z.object({
  questionText: z.string(),
  options: z.array(z.string()),
  correctAnswer: z.union([z.string(), z.array(z.string())]),
  explanation: z.string().optional(),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
  topicTags: z.array(z.string()).optional(),
});

const DetectParaphrasesInputSchema = z.object({
  mcqs: z.array(McqSchema).describe('A list of multiple-choice questions.'),
});
export type DetectParaphrasesInput = z.infer<typeof DetectParaphrasesInputSchema>;

const DetectParaphrasesOutputSchema = z.object({
  paraphrasePairs: z
    .array(z.tuple([z.number(), z.number()]))
    .describe('A list of tuples, where each tuple contains the indices of two MCQs that are paraphrases of each other.'),
});
export type DetectParaphrasesOutput = z.infer<typeof DetectParaphrasesOutputSchema>;

export async function detectParaphrases(input: DetectParaphrasesInput): Promise<DetectParaphrasesOutput> {
  return detectParaphrasesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectParaphrasesPrompt',
  input: {schema: DetectParaphrasesInputSchema},
  output: {schema: DetectParaphrasesOutputSchema},
  prompt: `You are an expert at identifying paraphrases. You are given a list of multiple-choice questions. Your task is to identify which questions are paraphrases of each other.

Here is the list of questions:

{{#each mcqs}}
Question {{@index}}:
Question Text: {{{questionText}}}
Options: {{#each options}}{{{this}}}, {{/each}}
{{/each}}

Return a list of tuples, where each tuple contains the indices of two questions that are paraphrases of each other. For example, if question 0 and question 2 are paraphrases, and question 1 and question 3 are paraphrases, then return [[0, 2], [1, 3]].

If there are no paraphrases, return an empty list.

Make sure that the tuples only contain the indices and nothing else.`,
});

const detectParaphrasesFlow = ai.defineFlow(
  {
    name: 'detectParaphrasesFlow',
    inputSchema: DetectParaphrasesInputSchema,
    outputSchema: DetectParaphrasesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
