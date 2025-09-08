
"use client";

import { EditTransactionSheet } from "@/components/edit-transaction-sheet";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useData } from "@/context/data-provider";
import { Transaction } from "@/lib/data";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { AddTransactionSheet } from "@/components/add-transaction-sheet";
import { DeleteTransactionDialog } from "@/components/delete-transaction-dialog";


export default function TransactionsPage() {
    const { currentProfileData } = useData();
    const { transactions } = currentProfileData;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    const transactionsWithCumulativeTotal = [...transactions]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) // Sort oldest to newest
      .reduce((acc, transaction) => {
          const previousTotal = acc.length > 0 ? acc[acc.length - 1].cumulativeTotal : 0;
          const currentAmount = transaction.type === 'income' ? transaction.amount : -transaction.amount;
          const cumulativeTotal = previousTotal + currentAmount;
          acc.push({ ...transaction, cumulativeTotal });
          return acc;
      }, [] as (Transaction & { cumulativeTotal: number })[])
      .reverse(); // Reverse for display (newest first)


    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl md:text-3xl font-bold font-headline">Transactions</h1>
                <AddTransactionSheet />
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Transaction History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px] hidden sm:table-cell">Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="hidden md:table-cell">Category</TableHead>
                                <TableHead className="hidden sm:table-cell">Type</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead className="text-right hidden lg:table-cell">Tax</TableHead>
                                <TableHead className="text-right hidden md:table-cell">Cumulative Total</TableHead>
                                <TableHead className="w-[50px] text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactionsWithCumulativeTotal.map((transaction: Transaction & { cumulativeTotal: number }) => (
                                <TableRow key={transaction.id}>
                                    <TableCell className="hidden sm:table-cell">{transaction.date}</TableCell>
                                    <TableCell className="font-medium">
                                        <div>{transaction.description}</div>
                                        <div className="text-xs text-muted-foreground sm:hidden">{transaction.date}</div>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{transaction.category}</TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge variant={transaction.type === 'income' ? 'secondary' : 'outline'}>
                                            {transaction.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className={`text-right font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-foreground'}`}>
                                        {transaction.type === 'income' ? '+' : '-'}
                                        {formatCurrency(transaction.amount)}
                                    </TableCell>
                                    <TableCell className="text-right hidden lg:table-cell">
                                        {formatCurrency(transaction.tax)}
                                        {transaction.amount > 0 && (
                                            <div className="text-xs text-muted-foreground">
                                                ({((transaction.tax / transaction.amount) * 100).toFixed(1)}%)
                                            </div>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right font-medium hidden md:table-cell">
                                        {formatCurrency(transaction.cumulativeTotal)}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <EditTransactionSheet transaction={transaction}>
                                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                        Edit
                                                    </DropdownMenuItem>
                                                </EditTransactionSheet>
                                                <DropdownMenuSeparator />
                                                <DeleteTransactionDialog transactionId={transaction.id}>
                                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-red-600">
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DeleteTransactionDialog>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
