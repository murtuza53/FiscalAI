"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useData } from "@/context/data-provider";
import { Target } from "lucide-react";

export default function GoalsPage() {
  const { currentProfileData } = useData();
  const { goals } = currentProfileData;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };
  
  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold font-headline">Financial Goals</h1>
            <Button disabled>Add New Goal</Button>
        </div>
        
        {goals.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {goals.map((goal) => {
                    const progress = (goal.currentAmount / goal.targetAmount) * 100;
                    return (
                        <Card key={goal.id}>
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full">
                                        <Target className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <CardTitle>{goal.name}</CardTitle>
                                        <CardDescription>Deadline: {goal.deadline}</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <Progress value={progress} />
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-muted-foreground">Progress</span>
                                        <span className="font-bold">{progress.toFixed(1)}%</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-muted-foreground">Current</span>
                                        <span className="font-bold">{formatCurrency(goal.currentAmount)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-muted-foreground">Target</span>
                                        <span className="font-bold">{formatCurrency(goal.targetAmount)}</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline" className="w-full" disabled>Adjust Goal</Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        ) : (
            <Card className="flex flex-col items-center justify-center p-12 text-center">
                <CardHeader>
                    <CardTitle>No Goals Yet</CardTitle>
                    <CardDescription>Start planning for your future by adding a financial goal.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button disabled>Add Your First Goal</Button>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
