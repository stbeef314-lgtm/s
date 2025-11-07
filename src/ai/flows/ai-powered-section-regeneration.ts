'use server';
/**
 * @fileOverview An AI agent that regenerates specific sections of an application.
 *
 * - regenerateSection - A function that handles the section regeneration process.
 * - RegenerateSectionInput - The input type for the regenerateSection function.
 * - RegenerateSectionOutput - The return type for the regenerateSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegenerateSectionInputSchema = z.object({
  appDescription: z.string().describe('A description of the overall application.'),
  sectionDescription: z.string().describe('A description of the section to be regenerated.'),
  stylePreferences: z.string().describe('Any specific style preferences for the regenerated section.'),
});
export type RegenerateSectionInput = z.infer<typeof RegenerateSectionInputSchema>;

const RegenerateSectionOutputSchema = z.object({
  regeneratedSectionCode: z.string().describe('The code for the regenerated section.'),
  designExplanation: z.string().describe('An explanation of the design choices made for the regenerated section.'),
});
export type RegenerateSectionOutput = z.infer<typeof RegenerateSectionOutputSchema>;

export async function regenerateSection(input: RegenerateSectionInput): Promise<RegenerateSectionOutput> {
  return regenerateSectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'regenerateSectionPrompt',
  input: {schema: RegenerateSectionInputSchema},
  output: {schema: RegenerateSectionOutputSchema},
  prompt: `You are an AI expert in generating application sections based on user descriptions and style preferences.

You will generate code for a specific section of an application, taking into account the overall application description, the section's specific requirements, and any style preferences provided.

Application Description: {{{appDescription}}}
Section Description: {{{sectionDescription}}}
Style Preferences: {{{stylePreferences}}}

Ensure the generated code is well-structured, efficient, and adheres to best practices.
Include a brief explanation of the design choices made and how the code fulfills the requirements.
`,
});

const regenerateSectionFlow = ai.defineFlow(
  {
    name: 'regenerateSectionFlow',
    inputSchema: RegenerateSectionInputSchema,
    outputSchema: RegenerateSectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
