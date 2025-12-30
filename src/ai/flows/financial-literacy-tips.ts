'use server';
/**
 * @fileOverview An AI agent that provides personalized financial literacy tips.
 *
 * - getFinancialLiteracyTips - A function that generates personalized financial advice.
 * - FinancialLiteracyTipsInput - The input type for the getFinancialLiteracyTips function.
 * - FinancialLiteracyTipsOutput - The return type for the getFinancialLiteracyTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialLiteracyTipsInputSchema = z.object({
  income: z.number().describe('Monthly income of the user.'),
  expenses: z.number().describe('Monthly expenses of the user.'),
  savings: z.number().describe('Total savings of the user.'),
  debt: z.number().describe('Total debt of the user.'),
  financialGoals: z
    .string()
    .describe('The financial goals of the user, e.g., buying a house, saving for retirement.'),
});
export type FinancialLiteracyTipsInput = z.infer<typeof FinancialLiteracyTipsInputSchema>;

const FinancialLiteracyTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('A list of personalized financial literacy tips.'),
});
export type FinancialLiteracyTipsOutput = z.infer<typeof FinancialLiteracyTipsOutputSchema>;

export async function getFinancialLiteracyTips(input: FinancialLiteracyTipsInput): Promise<FinancialLiteracyTipsOutput> {
  return financialLiteracyTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'financialLiteracyTipsPrompt',
  input: {schema: FinancialLiteracyTipsInputSchema},
  output: {schema: FinancialLiteracyTipsOutputSchema},
  prompt: `You are a financial advisor providing personalized financial literacy tips to users.

  Based on the user's financial situation and goals, provide a list of actionable tips to improve their financial health.

  Consider the following information about the user:
  Income: {{{income}}}
  Expenses: {{{expenses}}}
  Savings: {{{savings}}}
  Debt: {{{debt}}}
  Financial Goals: {{{financialGoals}}}

  Provide the tips in a concise and easy-to-understand manner.
  Keep the tips limited to 5.
  `,
});

const financialLiteracyTipsFlow = ai.defineFlow(
  {
    name: 'financialLiteracyTipsFlow',
    inputSchema: FinancialLiteracyTipsInputSchema,
    outputSchema: FinancialLiteracyTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
