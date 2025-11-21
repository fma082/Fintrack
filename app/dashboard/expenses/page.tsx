'use client';

import { useState } from 'react';
import { useExpenses, useCategories } from '@/hooks/useExpenses';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ExpenseForm } from '@/components/expenses/expense-form';
import { ExpenseTable } from '@/components/expenses/expense-table';

export default function ExpensesPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { data: expenses, isLoading } = useExpenses();
    const { data: categories } = useCategories();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Expenses</h1>
                    <p className="text-slate-400 mt-1">Track and manage your transactions</p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Expense
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-slate-900 border-slate-700 text-white">
                        <DialogHeader>
                            <DialogTitle>Add New Expense</DialogTitle>
                        </DialogHeader>
                        <ExpenseForm onSuccess={() => setIsDialogOpen(false)} />
                    </DialogContent>
                </Dialog>
            </div>

            <Card className="bg-slate-900/50 border-slate-700 backdrop-blur">
                <CardHeader>
                    <CardTitle className="text-white">All Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
                        </div>
                    ) : expenses && expenses.length > 0 ? (
                        <ExpenseTable expenses={expenses} />
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-slate-400">No expenses yet. Add your first transaction!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
