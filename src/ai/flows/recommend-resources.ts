'use server';
/**
 * @fileOverview A Genkit flow for recommending optimal resources for an emergency request.
 *
 * - recommendResources - A function that handles the resource recommendation process.
 * - RecommendResourcesInput - The input type for the recommendResources function.
 * - RecommendResourcesOutput - The return type for the recommendResources function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RecommendResourcesInputSchema = z.object({
  disasterType: z.string().describe('The type of disaster (e.g., flood, earthquake, fire, cyclone).'),
  severityLevel: z.enum(['Critical', 'High', 'Medium', 'Low']).describe('The severity level of the emergency.'),
  affectedPeopleCount: z.number().int().positive().describe('The number of people affected by the disaster.'),
  medicalNeeds: z.boolean().describe('Indicates if there are medical needs.'),
  foodNeeds: z.boolean().describe('Indicates if there is a food shortage.'),
  waterNeeds: z.boolean().describe('Indicates if there is a water shortage.'),
  childrenInvolved: z.boolean().describe('Indicates if children are involved.'),
  elderlyInvolved: z.boolean().describe('Indicates if elderly people are involved.'),
  additionalNotes: z.string().optional().describe('Any additional notes or specific requests.'),
});
export type RecommendResourcesInput = z.infer<typeof RecommendResourcesInputSchema>;

const RecommendResourcesOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      resource: z.string().describe('The type of resource recommended (e.g., Food Packets, Water Bottles, Medical Kits, Rescue Teams, Blankets, Boats, Shelter Tents).'),
      quantity: z.number().int().positive().describe('The recommended quantity of the resource.'),
      unit: z.string().describe('The unit of measurement for the quantity (e.g., units, liters, teams, kits, tents).'),
    })
  ).describe('A list of recommended resources with their quantities.'),
});
export type RecommendResourcesOutput = z.infer<typeof RecommendResourcesOutputSchema>;

export async function recommendResources(input: RecommendResourcesInput): Promise<RecommendResourcesOutput> {
  return recommendResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendResourcesPrompt',
  input: { schema: RecommendResourcesInputSchema },
  output: { schema: RecommendResourcesOutputSchema },
  prompt: `You are an AI assistant specialized in disaster relief logistics and resource allocation. Your goal is to recommend the optimal type and quantity of resources needed to address an emergency situation effectively.

Consider the following details from an emergency request:
- Disaster Type: {{{disasterType}}}
- Severity Level: {{{severityLevel}}}
- Affected People Count: {{{affectedPeopleCount}}}
- Medical Needs: {{{medicalNeeds}}}
- Food Needs: {{{foodNeeds}}}
- Water Needs: {{{waterNeeds}}}
- Children Involved: {{{childrenInvolved}}}
- Elderly Involved: {{{elderlyInvolved}}}
{{#if additionalNotes}}- Additional Notes: {{{additionalNotes}}}{{/if}}

Based on these specifics, provide a list of essential resources. For each resource, specify its name, the recommended quantity, and the appropriate unit. Prioritize life-saving supplies.

Example resources include: Food Packets, Water Bottles, Medical Kits, Blankets, Rescue Teams, Boats, Shelter Tents, etc.
Quantities should be realistic and adequate for the affected population.
`,
});

const recommendResourcesFlow = ai.defineFlow(
  {
    name: 'recommendResourcesFlow',
    inputSchema: RecommendResourcesInputSchema,
    outputSchema: RecommendResourcesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate resource recommendations.');
    }
    return output;
  }
);
