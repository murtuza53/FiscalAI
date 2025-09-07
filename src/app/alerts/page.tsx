"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { getBudgetAlert } from "@/lib/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useData } from "@/context/data-provider";

const alertFormSchema = z.object({
  category: z.string().min(1, "Please select a category."),
  budgetedAmount: z.coerce.number().positive(),
  actualAmount: z.coerce.number().positive(),
  timePeriod: z.string().min(1, "Time period is required."),
});

export default function AlertsPage() {
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { currentProfileData, isInitialized } = useData();
  
  const form = useForm<z.infer<typeof alertFormSchema>>({
    resolver: zodResolver(alertFormSchema),
    defaultValues: {
      category: "",
      budgetedAmount: 0,
      actualAmount: 0,
      timePeriod: "this month",
    },
  });

  async function onSubmit(values: z.infer<typeof alertFormSchema>) {
    setIsLoading(true);
    setError(null);
    setAlertMessage(null);

    const result = await getBudgetAlert(values);

    if (result.success) {
      setAlertMessage(result.data.alertMessage);
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  }

  if (!isInitialized) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Smart Alerts</h1>
        <p>Loading...</p>
      </div>
    );
  }

  const categories = [...new Set(currentProfileData.budgets.map(b => b.category))];
  
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Smart Alerts</h1>

      <Card>
        <CardHeader>
          <CardTitle>Budget Overrun Check</CardTitle>
          <CardDescription>
            Select a category to check if you've gone over budget and get AI-powered advice.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={(value) => {
                        field.onChange(value);
                        const budget = currentProfileData.budgets.find(b => b.category === value);
                        if (budget) {
                            form.setValue('budgetedAmount', budget.amount);
                            const spent = currentProfileData.transactions
                                .filter(t => t.category === value && t.type === 'expense')
                                .reduce((sum, t) => sum + t.amount, 0);
                            form.setValue('actualAmount', spent);
                        }
                    }} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a budget category" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <FormField
                  control={form.control}
                  name="budgetedAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budgeted Amount</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="400" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="actualAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Actual Amount Spent</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="450" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="timePeriod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time Period</FormLabel>
                      <FormControl>
                        <Input placeholder="this month" {...field} />
                      </FormControl>
                      <FormDescription>
                        e.g., "this month", "this quarter"
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Generating..." : "Get Alert"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {alertMessage && (
        <Alert>
            <Sparkles className="h-4 w-4" />
            <AlertTitle>Your Smart Alert</AlertTitle>
            <AlertDescription>
                {alertMessage}
            </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {error}
            </AlertDescription>
        </Alert>
      )}

    </div>
  );
}
