'use server';

/**
 * @fileOverview AI flow for suggesting optimal task scheduling based on priority and due date.
 *
 * - suggestTaskSchedule - A function that suggests the optimal time to schedule tasks.
 * - SuggestTaskScheduleInput - The input type for the suggestTaskSchedule function.
 * - SuggestTaskScheduleOutput - The return type for the suggestTaskSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTaskScheduleInputSchema = z.object({
  taskName: z.string().describe('The name of the task.'),
  dueDate: z.string().describe('The due date of the task in ISO format (YYYY-MM-DD).'),
  priority: z.enum(['high', 'medium', 'low']).describe('The priority of the task.'),
  currentTime: z
    .string()
    .optional()
    .describe('The current time, which can be used to determine urgency. Defaults to now.'),
});
export type SuggestTaskScheduleInput = z.infer<typeof SuggestTaskScheduleInputSchema>;

const SuggestTaskScheduleOutputSchema = z.object({
  suggestedTime: z.string().describe('The suggested time to schedule the task in ISO format.'),
  reasoning: z.string().describe('The reasoning behind the suggested time.'),
});
export type SuggestTaskScheduleOutput = z.infer<typeof SuggestTaskScheduleOutputSchema>;

export async function suggestTaskSchedule(input: SuggestTaskScheduleInput): Promise<SuggestTaskScheduleOutput> {
  return suggestTaskScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTaskSchedulePrompt',
  input: {schema: SuggestTaskScheduleInputSchema},
  output: {schema: SuggestTaskScheduleOutputSchema},
  prompt: `You are an AI assistant that suggests the optimal time to schedule tasks.

  Given the task name, due date, priority, and current time, determine the best time to schedule the task.

  Task Name: {{{taskName}}}
  Due Date: {{{dueDate}}}
  Priority: {{{priority}}}
  Current Time: {{{currentTime}}}

  Consider the priority and due date when suggesting a time. High-priority tasks with earlier due dates should be scheduled sooner.

  Respond with the suggested time in ISO format (YYYY-MM-DDTHH:mm:ss.sssZ) and the reasoning behind the suggestion.

  Format your answer as a JSON object matching the following schema:
  ${JSON.stringify(SuggestTaskScheduleOutputSchema.describe(''))}`,
});

const suggestTaskScheduleFlow = ai.defineFlow(
  {
    name: 'suggestTaskScheduleFlow',
    inputSchema: SuggestTaskScheduleInputSchema,
    outputSchema: SuggestTaskScheduleOutputSchema,
  },
  async input => {
    const currentTime = input.currentTime ?? new Date().toISOString();
    const {
      output,
    } = await prompt({
      ...input,
      currentTime,
    });
    return output!;
  }
);
