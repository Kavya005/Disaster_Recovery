import { config } from 'dotenv';
config();

import '@/ai/flows/prioritize-emergency-request.ts';
import '@/ai/flows/generate-situation-summary.ts';
import '@/ai/flows/recommend-resources.ts';
import '@/ai/flows/match-volunteer-to-task.ts';