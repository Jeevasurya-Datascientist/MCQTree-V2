import { config } from 'dotenv';
config();

import '@/ai/flows/generate-mcq-from-pasted-text.ts';
import '@/ai/flows/generate-mcq-from-document.ts';
import '@/ai/flows/detect-paraphrases-in-generated-mcqs.ts';
import '@/ai/flows/generate-mcq-from-camera.ts';
import '@/ai/flows/enhance-mcq-generation-with-google-search.ts';