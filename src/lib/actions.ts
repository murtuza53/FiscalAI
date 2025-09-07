"use server";

import { budgetOverrunAlerts } from '@/ai/flows/budget-overrun-alerts';
import type { BudgetOverrunAlertsInput } from '@/ai/flows/budget-overrun-alerts';

export async function getBudgetAlert(input: BudgetOverrunAlertsInput) {
    try {
        const result = await budgetOverrunAlerts(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error in getBudgetAlert:", error);
        return { success: false, error: "Failed to generate alert." };
    }
}
