'use server';
/**
 * @fileOverview A Genkit flow for the AI-Powered Text Enhancer tool.
 *
 * - aiPoweredTextEnhancer - A function that enhances text by rephrasing or summarizing.
 * - AiPoweredTextEnhancerInput - The input type for the aiPoweredTextEnhancer function.
 * - AiPoweredTextEnhancerOutput - The return type for the aiPoweredTextEnhancer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredTextEnhancerInputSchema = z.object({
  text: z.string().describe('The text to be analyzed and enhanced.'),
});
export type AiPoweredTextEnhancerInput = z.infer<typeof AiPoweredTextEnhancerInputSchema>;

const AiPoweredTextEnhancerOutputSchema = z.object({
  analysis: z.string().describe("An analysis of the input text, explaining the reasoning for any suggestions or why no suggestions are needed."),
  rephrasedText: z.string().optional().describe("A rephrased version of the input text for improved clarity, conciseness, or impact. Omit this field if the original text is already optimal."),
  summary: z.string().optional().describe("A concise summary of the input text. Omit this field if summarization is not applicable or beneficial."),
});
export type AiPoweredTextEnhancerOutput = z.infer<typeof AiPoweredTextEnhancerOutputSchema>;

export async function aiPoweredTextEnhancer(input: AiPoweredTextEnhancerInput): Promise<AiPoweredTextEnhancerOutput> {
  return aiPoweredTextEnhancerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredTextEnhancerPrompt',
  input: {schema: AiPoweredTextEnhancerInputSchema},
  output: {schema: AiPoweredTextEnhancerOutputSchema},
  prompt: `You are a professional text enhancement AI. Your goal is to analyze the provided text and offer constructive suggestions to improve it, such as rephrasing for clarity, conciseness, or better impact, or providing a concise summary if appropriate.

Carefully evaluate the text. If the text is well-written and requires no significant changes or summarization, provide an "analysis" explaining why it's optimal and omit the "rephrasedText" and "summary" fields.

If improvements can be made, decide whether rephrasing, summarization, or both would be most beneficial.

Input Text:
{{{text}}}`,
});

const aiPoweredTextEnhancerFlow = ai.defineFlow(
  {
    name: 'aiPoweredTextEnhancerFlow',
    inputSchema: AiPoweredTextEnhancerInputSchema,
    outputSchema: AiPoweredTextEnhancerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
