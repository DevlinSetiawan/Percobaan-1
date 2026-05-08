
'use server';
/**
 * @fileOverview A Genkit flow for generating child-friendly audio narration from an activity title.
 *
 * - generateActivityAudio - A function that handles the audio generation process.
 * - GenerateActivityAudioInput - The input type for the generateActivityAudio function.
 * - GenerateActivityAudioOutput - The return type for the generateActivityAudio function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import wav from 'wav';
import { Buffer } from 'buffer';

const GenerateActivityAudioInputSchema = z
  .string()
  .describe('The title of the activity for which to generate audio narration.');
export type GenerateActivityAudioInput = z.infer<typeof GenerateActivityAudioInputSchema>;

const GenerateActivityAudioOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe('The generated audio narration as a base64 encoded WAV data URI.'),
});
export type GenerateActivityAudioOutput = z.infer<typeof GenerateActivityAudioOutputSchema>;

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

export async function generateActivityAudio(
  input: GenerateActivityAudioInput
): Promise<GenerateActivityAudioOutput> {
  return generateActivityAudioFlow(input);
}

const generateActivityAudioFlow = ai.defineFlow(
  {
    name: 'generateActivityAudioFlow',
    inputSchema: GenerateActivityAudioInputSchema,
    outputSchema: GenerateActivityAudioOutputSchema,
  },
  async (input) => {
    let retries = 3;
    let delay = 2000;

    while (retries > 0) {
      try {
        const { media } = await ai.generate({
          model: googleAI.model('gemini-2.5-flash-preview-tts'),
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Algenib' },
              },
            },
          },
          prompt: `Please say: "${input}"`,
        });

        if (!media) {
          throw new Error('No audio media returned from the TTS model.');
        }

        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );

        const wavBase64 = await toWav(audioBuffer);

        return {
          audioDataUri: 'data:audio/wav;base64,' + wavBase64,
        };
      } catch (error: any) {
        const errorMessage = error.message || '';
        // Check for 429 Too Many Requests or quota issues
        if (errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED') || errorMessage.includes('quota')) {
          retries--;
          if (retries === 0) throw error;
          
          console.warn(`TTS Quota hit for "${input}", retrying in ${delay}ms... (${retries} retries left)`);
          await new Promise(resolve => setTimeout(resolve, delay));
          delay *= 2; // Exponential backoff
          continue;
        }
        throw error;
      }
    }
    throw new Error('Failed to generate audio after several retries due to quota limits.');
  }
);
