'use server';

/**
 * @fileOverview An AI agent that optimizes the display time of the application button, defined by LLM analysis of browsing behavior on the job details page.
 *
 * - optimizeApplicationButtonDisplay - A function that determines the optimal display moment for the application button.
 * - OptimizeApplicationButtonDisplayInput - The input type for the optimizeApplicationButtonDisplay function.
 * - OptimizeApplicationButtonDisplayOutput - The return type for the optimizeApplicationButtonDisplay function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeApplicationButtonDisplayInputSchema = z.object({
  pageContent: z.string().describe('The content of the job details page.'),
  userActions: z.string().describe('A description of the user actions on the page, such as scrolling, hovering, and clicking.'),
});
export type OptimizeApplicationButtonDisplayInput = z.infer<typeof OptimizeApplicationButtonDisplayInputSchema>;

const OptimizeApplicationButtonDisplayOutputSchema = z.object({
  displayMoment: z
    .string()
    .describe(
      'A description of the optimal moment to display the application button, based on the user behavior. Should be one of: immediate, after_scroll, after_reading, on_exit'
    ),
  reasoning: z.string().describe('The reasoning behind the suggested display moment.'),
});
export type OptimizeApplicationButtonDisplayOutput = z.infer<typeof OptimizeApplicationButtonDisplayOutputSchema>;

export async function optimizeApplicationButtonDisplay(input: OptimizeApplicationButtonDisplayInput): Promise<OptimizeApplicationButtonDisplayOutput> {
  return optimizeApplicationButtonDisplayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeApplicationButtonDisplayPrompt',
  input: {schema: OptimizeApplicationButtonDisplayInputSchema},
  output: {schema: OptimizeApplicationButtonDisplayOutputSchema},
  prompt: `You are an expert in user interface design and user experience, specializing in call to action optimization.

You will analyze the job details page content and user actions to determine the optimal moment to display the application button.

Consider the following factors:

- User engagement with the page content.
- User behavior patterns (scrolling, hovering, clicking).
- The context of the job details (e.g., required experience, skills, location).

Based on your analysis, determine the best moment to display the application button:

- immediate: Display the button immediately upon page load.
- after_scroll: Display the button after the user has scrolled a certain amount.
- after_reading: Display the button after the user has spent some time reading the content.
- on_exit: Display the button when the user is about to leave the page.

Provide your reasoning for the selected display moment. Output should be JSON.`,
});

const optimizeApplicationButtonDisplayFlow = ai.defineFlow(
  {
    name: 'optimizeApplicationButtonDisplayFlow',
    inputSchema: OptimizeApplicationButtonDisplayInputSchema,
    outputSchema: OptimizeApplicationButtonDisplayOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
