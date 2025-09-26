'use server';
/**
 * @fileOverview Generates a preliminary health report based on user-provided symptoms.
 *
 * - generatePreliminaryReport - A function that generates a preliminary health report.
 * - GeneratePreliminaryReportInput - The input type for the generatePreliminaryReport function.
 * - GeneratePreliminaryReportOutput - The return type for the generatePreliminaryReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePreliminaryReportInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A detailed description of the user provided symptoms.'),
});
export type GeneratePreliminaryReportInput = z.infer<typeof GeneratePreliminaryReportInputSchema>;

const GeneratePreliminaryReportOutputSchema = z.object({
  report: z.string().describe('A preliminary health report based on the provided symptoms.'),
  possibleConditions: z.string().describe('Possible health conditions based on the symptoms.'),
  nextSteps: z.string().describe('Suggested next steps for the user to take.'),
  precautions: z.string().describe('Precautions to be taken based on the symptoms.'),
});
export type GeneratePreliminaryReportOutput = z.infer<typeof GeneratePreliminaryReportOutputSchema>;

export async function generatePreliminaryReport(input: GeneratePreliminaryReportInput): Promise<GeneratePreliminaryReportOutput> {
  return generatePreliminaryReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePreliminaryReportPrompt',
  input: {schema: GeneratePreliminaryReportInputSchema},
  output: {schema: GeneratePreliminaryReportOutputSchema},
  prompt: `You are an AI health assistant that provides preliminary health reports based on symptoms.

  Based on the following symptoms, generate a preliminary health report, suggest possible conditions, recommend next steps, and provide precautions.

  Symptoms: {{{symptoms}}}

  Report:
  `,
});

const generatePreliminaryReportFlow = ai.defineFlow(
  {
    name: 'generatePreliminaryReportFlow',
    inputSchema: GeneratePreliminaryReportInputSchema,
    outputSchema: GeneratePreliminaryReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
