'use server';
/**
 * @fileOverview A Genkit flow for generating an AI-powered health cycle report.
 *
 * - generateAIHealthCycleReport - A function that generates an AI-powered health cycle report.
 * - AIHealthCycleReportInput - The input type for the generateAIHealthCycleReport function.
 * - AIHealthCycleReportOutput - The return type for the generateAIHealthCycleReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CycleEntrySchema = z.object({
  lastPeriod: z.string().describe('The start date of the period in YYYY-MM-DD format (e.g., "2023-10-26").'),
  cycleLength: z.number().describe('The length of the cycle in days, as a positive integer.'),
  symptoms: z.array(z.string()).describe('A comma-separated list of symptoms experienced during the cycle (e.g., "cramps, headaches, fatigue"). Can be an empty array.'),
  mood: z.array(z.string()).describe('A comma-separated list of moods experienced during the cycle (e.g., "irritable, happy, sad"). Can be an empty array.'),
});

const AIHealthCycleReportInputSchema = z.object({
  cycleHistory: z.array(CycleEntrySchema).describe('An array of historical menstrual cycle data. Provide at least 3 cycle entries for meaningful analysis.'),
});
export type AIHealthCycleReportInput = z.infer<typeof AIHealthCycleReportInputSchema>;

const AIHealthCycleReportOutputSchema = z.object({
  summary: z.string().describe('A comprehensive summary of the user\'s menstrual cycle patterns and trends based on the provided history. This should include average cycle length, common symptoms, and mood patterns.'),
  irregularitiesDetected: z.boolean().describe('True if any significant irregularities (e.g., highly variable cycle lengths, unusually severe or consistent symptoms) are detected in the cycle patterns, false otherwise.'),
  irregularitiesDescription: z.string().describe('A detailed description of any detected irregularities and their potential implications. If no significant irregularities are found, state "No significant irregularities detected."'),
  lifestyleTips: z.array(z.string()).describe('Personalized and actionable lifestyle recommendations (e.g., exercise, stress management, sleep) based on the cycle report and detected patterns or irregularities.'),
  nutritionTips: z.array(z.string()).describe('Personalized and actionable nutrition recommendations (e.g., specific foods, dietary adjustments, hydration) based on the cycle report and detected patterns or irregularities.'),
});
export type AIHealthCycleReportOutput = z.infer<typeof AIHealthCycleReportOutputSchema>;

export async function generateAIHealthCycleReport(input: AIHealthCycleReportInput): Promise<AIHealthCycleReportOutput> {
  return aiHealthCycleReportFlow(input);
}

const aiHealthCycleReportPrompt = ai.definePrompt({
  name: 'aiHealthCycleReportPrompt',
  input: { schema: AIHealthCycleReportInputSchema },
  output: { schema: AIHealthCycleReportOutputSchema },
  prompt: `You are an empathetic and knowledgeable AI-powered women's health assistant specializing in menstrual and reproductive health. Your goal is to provide insightful and actionable reports.

The user has provided their menstrual cycle history. Please analyze this data to:
1. Summarize their overall cycle patterns, including average cycle length, recurring symptoms, and mood fluctuations.
2. Identify and describe any irregularities or significant deviations from a typical cycle (e.g., highly variable cycle lengths, unusually severe symptoms, missing periods if inferred).
3. Offer personalized lifestyle tips tailored to their unique cycle patterns and any detected irregularities.
4. Offer personalized nutrition tips tailored to their unique cycle patterns and any detected irregularities.

Here is the user's menstrual cycle history:
{{#each cycleHistory}}
- Cycle starting {{this.lastPeriod}}: Length {{this.cycleLength}} days. Symptoms: {{#if this.symptoms.length}}{{this.symptoms.join(", ")}}{{else}}None{{/if}}. Moods: {{#if this.mood.length}}{{this.mood.join(", ")}}{{else}}None{{/if}}.
{{/each}}

Please ensure your response is a JSON object strictly conforming to the AIHealthCycleReportOutputSchema, with clear and concise points. If there are fewer than 3 cycle entries, please mention that more data is needed for a comprehensive analysis, but still provide a basic report based on available data.
`,
});

const aiHealthCycleReportFlow = ai.defineFlow(
  {
    name: 'aiHealthCycleReportFlow',
    inputSchema: AIHealthCycleReportInputSchema,
    outputSchema: AIHealthCycleReportOutputSchema,
  },
  async (input) => {
    const { output } = await aiHealthCycleReportPrompt(input);
    return output!;
  }
);
