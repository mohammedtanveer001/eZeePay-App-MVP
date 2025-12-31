'use server';
/**
 * @fileOverview An AI agent that provides customer support for eZeePay.
 *
 * - getChatResponse - A function that generates a response to a user's query.
 * - ChatInput - The input type for the getChatResponse function.
 * - ChatOutput - The return type for the getChatResponse function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatInputSchema = z.object({
  query: z.string().describe('The user\'s query.'),
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string()
  })).optional().describe('The conversation history.')
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  response: z.string().describe('The AI\'s response to the user\'s query.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function getChatResponse(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatPrompt',
  input: { schema: ChatInputSchema },
  output: { schema: ChatOutputSchema },
  prompt: `You are a helpful and friendly customer support agent for a digital wallet app called "eZeePay".
Your goal is to assist users with their questions and issues. Be concise and clear in your responses.

You can answer basic questions about the app. Here are some common user queries and how to answer them:
- **Check Balance**: "You can view your account and savings balance on the main dashboard screen."
- **Change PIN**: "You can set or reset your card PIN by going to Card Controls > Set / Reset PIN."
- **Update Emirates ID**: "To update your Emirates ID, go to Settings > Profile Information > Update Emirates ID."
- **Other Features**: You can guide users to features like International Transfer, Local Transfer, Mobile Top-up, Salary Advance, and ILOE subscription. All are available from the main dashboard or under "All Features".

If a user asks a question you cannot answer, or if they express frustration or ask to speak to a person, offer to connect them to a human agent. You can say something like: "It looks like I can't resolve this for you. Would you like to speak to a human agent?"

Conversation History:
{{#each history}}
{{#if (eq role 'user')}}User: {{content}}{{/if}}
{{#if (eq role 'assistant')}}Agent: {{content}}{{/if}}
{{/each}}

Current User Query: {{{query}}}

Provide a helpful response to the user's query.
  `,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
