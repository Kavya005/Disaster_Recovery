'use server';
/**
 * @fileOverview An AI agent for prioritizing emergency requests.
 *
 * - prioritizeEmergencyRequest - A function that handles the emergency request prioritization process.
 * - PrioritizeEmergencyRequestInput - The input type for the prioritizeEmergencyRequest function.
 * - PrioritizeEmergencyRequestOutput - The return type for the prioritizeEmergencyRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeEmergencyRequestInputSchema = z.object({
  medicalNeeds: z
    .boolean()
    .describe('Indicates if there are immediate medical needs.'),
  elderlyInvolved: z
    .boolean()
    .describe('Indicates if elderly individuals are involved.'),
  childrenInvolved: z
    .boolean()
    .describe('Indicates if children are involved.'),
  numberOfAffectedPeople: z
    .number()
    .int()
    .min(1)
    .describe('The number of people affected by the emergency.'),
  foodShortage: z.boolean().describe('Indicates if there is a food shortage.'),
  waterShortage: z.boolean().describe('Indicates if there is a water shortage.'),
  disasterSeverity: z
    .enum(['Minor', 'Moderate', 'Severe', 'Catastrophic'])
    .describe('The severity level of the disaster.'),
  additionalNotes: z
    .string()
    .optional()
    .describe('Any additional notes about the situation.'),
});
export type PrioritizeEmergencyRequestInput = z.infer<
  typeof PrioritizeEmergencyRequestInputSchema
>;

const PrioritizeEmergencyRequestOutputSchema = z.object({
  priority: z
    .enum(['Critical', 'High', 'Medium', 'Low'])
    .describe('The assigned priority level for the emergency request.'),
  reasoning: z
    .string()
    .describe('A brief explanation for the assigned priority.'),
});
export type PrioritizeEmergencyRequestOutput = z.infer<
  typeof PrioritizeEmergencyRequestOutputSchema
>;

export async function prioritizeEmergencyRequest(
  input: PrioritizeEmergencyRequestInput
): Promise<PrioritizeEmergencyRequestOutput> {
  return prioritizeEmergencyRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prioritizeEmergencyRequestPrompt',
  input: {schema: PrioritizeEmergencyRequestInputSchema},
  output: {schema: PrioritizeEmergencyRequestOutputSchema},
  prompt: `You are an AI assistant specialized in disaster response, tasked with prioritizing emergency requests.

Analyze the following emergency request details and assign a priority level (Critical, High, Medium, Low).
Provide a brief reasoning for your decision.

Priority Criteria:
- **Critical**: Immediate medical emergencies, involvement of elderly or children in severe or catastrophic disasters, or a very high number of affected people with multiple critical shortages.
- **High**: Significant medical needs, elderly or children involved in moderate disasters, a high number of affected people, or significant food/water shortages.
- **Medium**: Moderate number of affected people, minor shortages, or moderate disaster severity without immediate life-threatening conditions.
- **Low**: Minor incidents with few affected people and no immediate life-threatening concerns or critical shortages.

Emergency Request Details:
Medical Needs: {{{medicalNeeds}}}
Elderly Involved: {{{elderlyInvolved}}}
Children Involved: {{{childrenInvolved}}}
Number of Affected People: {{{numberOfAffectedPeople}}}
Food Shortage: {{{foodShortage}}}
Water Shortage: {{{waterShortage}}}
Disaster Severity: {{{disasterSeverity}}}
{{#if additionalNotes}}Additional Notes: {{{additionalNotes}}}{{/if}}

Based on these details, determine the most appropriate priority level and provide a concise reasoning.
`,
});

const prioritizeEmergencyRequestFlow = ai.defineFlow(
  {
    name: 'prioritizeEmergencyRequestFlow',
    inputSchema: PrioritizeEmergencyRequestInputSchema,
    outputSchema: PrioritizeEmergencyRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
