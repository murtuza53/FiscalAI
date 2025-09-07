// budget-overrun-alerts.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating budget overrun alerts.
 *
 * - budgetOverrunAlerts - A function that generates alerts when a user exceeds their budget in a specific category.
 * - BudgetOverrunAlertsInput - The input type for the budgetOverrunAlerts function.
 * - BudgetOverrunAlertsOutput - The return type for the budgetOverrunAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BudgetOverrunAlertsInputSchema = z.object({
  category: z.string().describe('The budget category (e.g., groceries, utilities).'),
  budgetedAmount: z.number().describe('The budgeted amount for the category.'),
  actualAmount: z.number().describe('The actual amount spent in the category.'),
  timePeriod: z.string().describe('The time period for the budget (e.g., this month).'),
});

export type BudgetOverrunAlertsInput = z.infer<typeof BudgetOverrunAlertsInputSchema>;

const BudgetOverrunAlertsOutputSchema = z.object({
  alertMessage: z.string().describe('The alert message indicating the budget overrun.'),
});

export type BudgetOverrunAlertsOutput = z.infer<typeof BudgetOverrunAlertsOutputSchema>;

export async function budgetOverrunAlerts(input: BudgetOverrunAlertsInput): Promise<BudgetOverrunAlertsOutput> {
  return budgetOverrunAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'budgetOverrunAlertsPrompt',
  input: {schema: BudgetOverrunAlertsInputSchema},
  output: {schema: BudgetOverrunAlertsOutputSchema},
  prompt: `You are a personal finance advisor. Generate a concise and helpful alert message when a user has exceeded their budget in a specific category.

  Category: {{{category}}}
  Budgeted Amount: {{{budgetedAmount}}}
  Actual Amount: {{{actualAmount}}}
  Time Period: {{{timePeriod}}}

  Compose a message that informs the user of the overrun and suggests a possible action.
  `,
});

const budgetOverrunAlertsFlow = ai.defineFlow(
  {
    name: 'budgetOverrunAlertsFlow',
    inputSchema: BudgetOverrunAlertsInputSchema,
    outputSchema: BudgetOverrunAlertsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
