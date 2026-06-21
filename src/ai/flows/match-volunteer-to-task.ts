'use server';
/**
 * @fileOverview This file implements a Genkit flow for matching volunteers to emergency tasks.
 *
 * - matchVolunteerToTask - A function that handles the volunteer matching process.
 * - MatchVolunteerToTaskInput - The input type for the matchVolunteerToTask function.
 * - MatchVolunteerToTaskOutput - The return type for the matchVolunteerToTask function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VolunteerSchema = z.object({
  id: z.string().describe('Unique identifier for the volunteer.'),
  name: z.string().describe('The name of the volunteer.'),
  skills: z.array(z.string()).describe('A list of skills the volunteer possesses (e.g., "first aid", "rescue", "logistics").'),
  location: z.string().describe('The geographical location of the volunteer (e.g., "latitude,longitude" or "address").'),
  availability: z.string().describe('The current availability status of the volunteer (e.g., "available now", "available within 1 hour", "unavailable").'),
});

const EmergencyRequestSchema = z.object({
  id: z.string().describe('Unique identifier for the emergency request.'),
  disasterType: z.string().describe('The type of disaster (e.g., "flood", "earthquake", "fire").'),
  location: z.string().describe('The location of the emergency (e.g., "latitude,longitude" or "address").'),
  requiredSkills: z.array(z.string()).describe('A list of skills required for this emergency (e.g., "medical", "search and rescue", "food distribution").'),
  severity: z.enum(['Critical', 'High', 'Medium', 'Low']).describe('The severity level of the emergency.'),
  affectedPeopleCount: z.number().describe('The number of people affected by the emergency.'),
  notes: z.string().describe('Additional notes or details about the emergency.'),
});

const MatchVolunteerToTaskInputSchema = z.object({
  emergencyRequest: EmergencyRequestSchema,
  availableVolunteers: z.array(VolunteerSchema),
});
export type MatchVolunteerToTaskInput = z.infer<typeof MatchVolunteerToTaskInputSchema>;

const RecommendedVolunteerSchema = z.object({
  volunteerId: z.string().describe('The ID of the recommended volunteer.'),
  reason: z.string().describe('A brief explanation of why this volunteer is recommended, considering skills, location, and availability.'),
  matchScore: z.number().min(0).max(100).describe('A score from 0 to 100 indicating how well this volunteer matches the requirements.'),
});

const MatchVolunteerToTaskOutputSchema = z.object({
  recommendedVolunteers: z.array(RecommendedVolunteerSchema).describe('A list of volunteers recommended for the task, ordered by match score.'),
});
export type MatchVolunteerToTaskOutput = z.infer<typeof MatchVolunteerToTaskOutputSchema>;

export async function matchVolunteerToTask(input: MatchVolunteerToTaskInput): Promise<MatchVolunteerToTaskOutput> {
  return matchVolunteerToTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchVolunteerToTaskPrompt',
  input: { schema: MatchVolunteerToTaskInputSchema },
  output: { schema: MatchVolunteerToTaskOutputSchema },
  prompt: `You are an AI assistant specializing in matching volunteers to emergency tasks for disaster response.
Your goal is to recommend the most suitable volunteers from a given list for a specific emergency request, considering their skills, location, and availability.

Emergency Request Details:
- ID: {{{emergencyRequest.id}}}
- Disaster Type: {{{emergencyRequest.disasterType}}}
- Location: {{{emergencyRequest.location}}}
- Required Skills: {{#each emergencyRequest.requiredSkills}}{{#unless @first}}, {{/unless}}{{{this}}}{{/each}}
- Severity: {{{emergencyRequest.severity}}}
- Affected People: {{{emergencyRequest.affectedPeopleCount}}}
- Notes: {{{emergencyRequest.notes}}}

Available Volunteers:
{{#each availableVolunteers}}
  - Volunteer ID: {{{this.id}}}
  - Name: {{{this.name}}}
  - Skills: {{#each this.skills}}{{#unless @first}}, {{/unless}}{{{this}}}{{/each}}
  - Location: {{{this.location}}}
  - Availability: {{{this.availability}}}
{{/each}}

Based on the above information, recommend volunteers who are best suited for this emergency request.
For each recommended volunteer, provide a brief reason for the recommendation and a match score from 0 to 100.
Prioritize volunteers based on:
1. Matching required skills.
2. Close proximity to the emergency location.
3. Immediate availability.

Order the recommended volunteers by their match score in descending order (highest score first). If no volunteers are suitable, return an empty array.`,
});

const matchVolunteerToTaskFlow = ai.defineFlow(
  {
    name: 'matchVolunteerToTaskFlow',
    inputSchema: MatchVolunteerToTaskInputSchema,
    outputSchema: MatchVolunteerToTaskOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
