'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a personalized progressive relaxation script using AI.
 *
 * generateProgressiveRelaxationScript - A function that generates a progressive relaxation script.
 * GenerateProgressiveRelaxationScriptInput - The input type for the generateProgressiveRelaxationScript function.
 * GenerateProgressiveRelaxationScriptOutput - The return type for the generateProgressiveRelaxationScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProgressiveRelaxationScriptInputSchema = z.object({
  userDetails: z
    .string()
    .describe(
      'Details about the user, including their age, gender, and any physical conditions or areas of concern.'
    ),
  durationPreference: z
    .string()
    .describe('The preferred duration of the relaxation session (e.g., short, medium, long).'),
  focusAreaPreference: z
    .string()
    .describe(
      'Any specific areas of the body the user wants to focus on during the relaxation (e.g., neck, shoulders, back).'
    ),
});
export type GenerateProgressiveRelaxationScriptInput = z.infer<
  typeof GenerateProgressiveRelaxationScriptInputSchema
>;

const GenerateProgressiveRelaxationScriptOutputSchema = z.object({
  relaxationScript: z
    .string()
    .describe('The generated personalized progressive relaxation script.'),
});
export type GenerateProgressiveRelaxationScriptOutput = z.infer<
  typeof GenerateProgressiveRelaxationScriptOutputSchema
>;

export async function generateProgressiveRelaxationScript(
  input: GenerateProgressiveRelaxationScriptInput
): Promise<GenerateProgressiveRelaxationScriptOutput> {
  return generateProgressiveRelaxationScriptFlow(input);
}

const progressiveRelaxationScriptPrompt = ai.definePrompt({
  name: 'progressiveRelaxationScriptPrompt',
  input: {schema: GenerateProgressiveRelaxationScriptInputSchema},
  output: {schema: GenerateProgressiveRelaxationScriptOutputSchema},
  prompt: `You are a relaxation and mindfulness expert. Your task is to generate a personalized progressive relaxation script based on the user's preferences and needs.

  Consider the user's details, preferred duration, and focus areas to create a script that guides the user through tensing and relaxing different muscle groups.

  User Details: {{{userDetails}}}
  Duration Preference: {{{durationPreference}}}
  Focus Area Preference: {{{focusAreaPreference}}}

  Generate a detailed and easy-to-follow progressive relaxation script.
  The relaxationScript should be no more than 500 words.
  `,
});

const generateProgressiveRelaxationScriptFlow = ai.defineFlow(
  {
    name: 'generateProgressiveRelaxationScriptFlow',
    inputSchema: GenerateProgressiveRelaxationScriptInputSchema,
    outputSchema: GenerateProgressiveRelaxationScriptOutputSchema,
  },
  async input => {
    const {output} = await progressiveRelaxationScriptPrompt(input);
    return output!;
  }
);
