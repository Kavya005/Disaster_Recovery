'use server';
/**
 * @fileOverview An AI agent that generates concise summaries of the overall disaster situation.
 *
 * - generateSituationSummary - A function that handles the generation of a situation summary.
 * - GenerateSituationSummaryInput - The input type for the generateSituationSummary function.
 * - GenerateSituationSummaryOutput - The return type for the generateSituationSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSituationSummaryInputSchema = z.object({
  activeRequestsCount: z.number().describe('The total number of active emergency requests.'),
  criticalRequestsCount: z.number().describe('The number of critical emergency requests.'),
  hotspotsAndNeeds: z.array(z.string()).describe('A list of critical hotspots or specific resource needs, e.g., "Flood zone A requires additional medical supplies."'),
  availableVolunteers: z.number().describe('The number of volunteers currently available.'),
  resourceShortages: z.array(z.string()).describe('A list of specific resource shortages, e.g., "Lack of blankets in Shelter C."'),
});
export type GenerateSituationSummaryInput = z.infer<typeof GenerateSituationSummaryInputSchema>;

const GenerateSituationSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise, AI-powered summary of the overall disaster situation.'),
});
export type GenerateSituationSummaryOutput = z.infer<typeof GenerateSituationSummaryOutputSchema>;

export async function generateSituationSummary(input: GenerateSituationSummaryInput): Promise<GenerateSituationSummaryOutput> {
  return generateSituationSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'situationSummaryPrompt',
  input: { schema: GenerateSituationSummaryInputSchema },
  output: { schema: GenerateSituationSummaryOutputSchema },
  prompt: `As an administrator, I need a concise, AI-powered summary of the current disaster situation.
Highlight critical incidents and resource needs.

Overall Situation:
- Total active requests: {{{activeRequestsCount}}}
- Critical requests: {{{criticalRequestsCount}}}
- Available volunteers: {{{availableVolunteers}}}

Critical Hotspots and Specific Needs:
{{#if hotspotsAndNeeds}}
{{#each hotspotsAndNeeds}}- {{{this}}}
{{/each}}
{{else}}No specific hotspots or needs reported.
{{/if}}

Resource Shortages:
{{#if resourceShortages}}
{{#each resourceShortages}}- {{{this}}}
{{/each}}
{{else}}No major resource shortages reported.
{{/if}}

Generate a brief executive summary (2-3 sentences) based on the above information. Focus on actionable insights for an admin to quickly understand the status and make informed decisions.
`,
});

const generateSituationSummaryFlow = ai.defineFlow(
  {
    name: 'generateSituationSummaryFlow',
    inputSchema: GenerateSituationSummaryInputSchema,
    outputSchema: GenerateSituationSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
