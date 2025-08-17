'use server';
/**
 * @fileOverview Generates MCQs from pasted text.
 *
 * - generateMcqFromPastedText - A function that handles the MCQ generation from pasted text.
 * - GenerateMcqFromPastedTextInput - The input type for the generateMcqFromPastedText function.
 * - GenerateMcqFromPastedTextOutput - The return type for the generateMcqFromPastedText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMcqFromPastedTextInputSchema = z.object({
  pastedText: z.string().describe('The text pasted by the user.'),
  numberOfQuestions: z.number().default(4).describe('The number of MCQs to generate.'),
  difficultyDistribution: z
    .object({
      easy: z.number().min(0).max(1).default(0.3),
      medium: z.number().min(0).max(1).default(0.4),
      hard: z.number().min(0).max(1).default(0.3),
    })
    .describe('The distribution of difficulty levels for the generated MCQs.'),
});
export type GenerateMcqFromPastedTextInput = z.infer<
  typeof GenerateMcqFromPastedTextInputSchema
>;

const GenerateMcqFromPastedTextOutputSchema = z.object({
  mcqs: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()),
        correctAnswer: z.array(z.string()),
        explanation: z.string().optional(),
        difficulty: z.enum(['Easy', 'Medium', 'Hard']),
        topicTags: z.array(z.string()).optional(),
      })
    )
    .describe('The generated MCQs.'),
});
export type GenerateMcqFromPastedTextOutput = z.infer<
  typeof GenerateMcqFromPastedTextOutputSchema
>;

export async function generateMcqFromPastedText(
  input: GenerateMcqFromPastedTextInput
): Promise<GenerateMcqFromPastedTextOutput> {
  return generateMcqFromPastedTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMcqFromPastedTextPrompt',
  input: {schema: GenerateMcqFromPastedTextInputSchema},
  output: {schema: GenerateMcqFromPastedTextOutputSchema},
  prompt: `You are an expert teacher generating multiple choice questions from text.

  Generate {{numberOfQuestions}} multiple choice questions from the following text.

  Text: {{{pastedText}}}

  The difficulty distribution is as follows:
  Easy: {{difficultyDistribution.easy}}
  Medium: {{difficultyDistribution.medium}}
  Hard: {{difficultyDistribution.hard}}

  Make sure to vary the difficulty appropriately, and the total number of questions generated matches numberOfQuestions.

  The outputted JSON should have mcqs as a list, where each element is a question with the following keys:
  - question: the question text
  - options: a list of possible answers
  - correctAnswer: the correct answer(s). There may be multiple correct answers.
  - explanation: an explanation of the correct answer (optional)
  - difficulty: the difficulty of the question (Easy, Medium, Hard)
  - topicTags: a list of topic tags (optional)
  `,
});

const generateMcqFromPastedTextFlow = ai.defineFlow(
  {
    name: 'generateMcqFromPastedTextFlow',
    inputSchema: GenerateMcqFromPastedTextInputSchema,
    outputSchema: GenerateMcqFromPastedTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
