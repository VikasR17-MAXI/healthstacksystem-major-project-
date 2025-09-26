import { config } from 'dotenv';
config();

import '@/ai/flows/generate-preliminary-report.ts';
import '@/ai/flows/provide-personalized-recommendations.ts';
import '@/ai/flows/speech-to-text.ts';
