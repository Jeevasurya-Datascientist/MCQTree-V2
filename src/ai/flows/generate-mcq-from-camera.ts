'use server';
/**
 * @fileOverview Generates multiple-choice questions (MCQs) from an image captured via camera.
 *
 * - generateMcqFromCamera - A function that takes an image (as a data URI) and generates MCQs.
 * - GenerateMcqFromCameraInput - The input type for the generateMcqFromCamera function.
 * - GenerateMcqFromCameraOutput - The return type for the generateMcqFromCamera function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMcqFromCameraInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of text, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  numberOfQuestions: z.number().default(4).describe('The number of MCQs to generate.'),
});
export type GenerateMcqFromCameraInput = z.infer<typeof GenerateMcqFromCameraInputSchema>;

const GenerateMcqFromCameraOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()),
      correctAnswer: z.union([z.string(), z.array(z.string())]),
      explanation: z.string().optional(),
    })
  ),
});
export type GenerateMcqFromCameraOutput = z.infer<typeof GenerateMcqFromCameraOutputSchema>;

export async function generateMcqFromCamera(input: GenerateMcqFromCameraInput): Promise<GenerateMcqFromCameraOutput> {
  return generateMcqFromCameraFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMcqFromCameraPrompt',
  input: {schema: GenerateMcqFromCameraInputSchema},
  output: {schema: GenerateMcqFromCameraOutputSchema},
  prompt: `You are an expert teacher generating multiple-choice questions from text extracted from an image.  Generate {{{numberOfQuestions}}} questions.

Text: {{{media url=photoDataUri}}}

Each question should have 4 options, and clearly indicate the correct answer(s). Also include an explanation of the correct answer.

Ensure the questions are relevant and appropriate for educational purposes. The output should be formatted as a JSON object.`,
});

const generateMcqFromCameraFlow = ai.defineFlow(
  {
    name: 'generateMcqFromCameraFlow',
    inputSchema: GenerateMcqFromCameraInputSchema,
    outputSchema: GenerateMcqFromCameraOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
