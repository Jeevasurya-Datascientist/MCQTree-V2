'use server';
/**
 * @fileOverview An AI agent that generates multiple-choice questions (MCQs) from a document.
 *
 * - generateMcqFromDocument - A function that generates MCQs from a document.
 * - GenerateMcqFromDocumentInput - The input type for the generateMcqFromDocument function.
 * - GenerateMcqFromDocumentOutput - The return type for the generateMcqFromDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMcqFromDocumentInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document (PDF, DOCX, etc.), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  numberOfQuestions: z
    .number()
    .default(5)
    .describe('The number of MCQs to generate.'),
  difficultyDistribution: z
    .string()
    .default('Easy:2,Medium:2,Hard:1')
    .describe(
      'The distribution of difficulty levels for the generated MCQs. Example: Easy:2,Medium:2,Hard:1'
    ),
});
export type GenerateMcqFromDocumentInput = z.infer<typeof GenerateMcqFromDocumentInputSchema>;

const GenerateMcqFromDocumentOutputSchema = z.object({
  mcqs: z.array(
    z.object({
      questionText: z.string().describe('The text of the question.'),
      options: z.array(z.string()).describe('The options for the question.'),
      correctAnswer: z.array(z.string()).describe('The correct answer(s) to the question.'),
      explanation: z.string().describe('The explanation for the correct answer.'),
      difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the question.'),
      topicTags: z.array(z.string()).describe('The topic tags for the question.'),
    })
  ),
});
export type GenerateMcqFromDocumentOutput = z.infer<typeof GenerateMcqFromDocumentOutputSchema>;

export async function generateMcqFromDocument(input: GenerateMcqFromDocumentInput): Promise<GenerateMcqFromDocumentOutput> {
  return generateMcqFromDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMcqFromDocumentPrompt',
  input: {schema: GenerateMcqFromDocumentInputSchema},
  output: {schema: GenerateMcqFromDocumentOutputSchema},
  prompt: `You are an expert teacher generating multiple-choice questions from a given document. You will generate {{{numberOfQuestions}}} questions.
The difficulty distribution is {{{difficultyDistribution}}}.

Document content: {{media url=documentDataUri}}`,
});

const generateMcqFromDocumentFlow = ai.defineFlow(
  {
    name: 'generateMcqFromDocumentFlow',
    inputSchema: GenerateMcqFromDocumentInputSchema,
    outputSchema: GenerateMcqFromDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
