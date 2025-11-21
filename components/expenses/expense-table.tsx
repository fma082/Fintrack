'use client';

import { format } from 'date-fns';
import { Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Expense } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';

interface ExpenseTableProps {
    expenses: Expense[];
}

export function ExpenseTable({ expenses }: ExpenseTableProps) {
    const queryClient = useQueryClient();

    const deleteExpense = useMutation({
        mutationFn: async (id: string) => {
            const supabase = createClient();
            const { error } = await supabase.from('expenses').delete().eq('id', id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
        },
    });

    return (
        <div className="rounded-md border border-slate-700">
            <Table>
                <TableHeader>
                    <TableRow className="border-slate-700 hover:bg-slate-800/50">
                        <TableHead className="text-slate-300">Date</TableHead>
                        <TableHead className="text-slate-300">Description</TableHead>
                        <TableHead className="text-slate-300">Category</TableHead>
                        <TableHead className="text-slate-300">Amount</TableHead>
                        <TableHead className="text-slate-300 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {expenses.map((expense) => (
                        <TableRow key={expense.id} className="border-slate-700 hover:bg-slate-800/50">
                            <TableCell className="text-slate-300">
                                {format(new Date(expense.date), 'MMM dd, yyyy')}
                            </TableCell>
                            <TableCell className="text-white">
                                {expense.description || 'No description'}
                            </TableCell>
                            <TableCell>
                                <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                                    {expense.category?.icon} {expense.category?.name}
                                </Badge>
                                {expense.subcategory && (
                                    <Badge variant="outline" className="ml-2 border-slate-600 text-slate-400">
                                        {expense.subcategory.name}
                                    </Badge>
                                )}
                            </TableCell>
                            <TableCell className="text-white font-semibold">
                                {expense.currency} {Number(expense.amount).toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                        onClick={() => deleteExpense.mutate(expense.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
