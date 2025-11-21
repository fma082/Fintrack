'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { expenseSchema, type ExpenseFormData } from '@/lib/validations';
import { useCategories, useSubcategories } from '@/hooks/useExpenses';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

interface ExpenseFormProps {
    onSuccess?: () => void;
}

export function ExpenseForm({ onSuccess }: ExpenseFormProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const queryClient = useQueryClient();
    const { data: categories } = useCategories();
    const { data: subcategories } = useSubcategories(selectedCategory);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<ExpenseFormData>({
        resolver: zodResolver(expenseSchema),
        defaultValues: {
            date: new Date(),
            currency: 'USD',
        },
    });

    const createExpense = useMutation({
        mutationFn: async (data: ExpenseFormData) => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) throw new Error('Not authenticated');

            const { error } = await supabase.from('expenses').insert({
                user_id: user.id,
                amount: data.amount,
                currency: data.currency,
                category_id: data.category_id,
                subcategory_id: data.subcategory_id,
                date: data.date.toISOString().split('T')[0],
                description: data.description,
            });

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
            reset();
            onSuccess?.();
        },
    });

    const onSubmit = (data: ExpenseFormData) => {
        createExpense.mutate(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        {...register('amount', { valueAsNumber: true })}
                        className="bg-slate-800 border-slate-700 text-white"
                    />
                    {errors.amount && (
                        <p className="text-sm text-red-400">{errors.amount.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select
                        defaultValue="USD"
                        onValueChange={(value) => setValue('currency', value)}
                    >
                        <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="GBP">GBP</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                    onValueChange={(value) => {
                        setValue('category_id', value);
                        setSelectedCategory(value);
                    }}
                >
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                        <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                        {categories?.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                                {category.icon} {category.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {errors.category_id && (
                    <p className="text-sm text-red-400">{errors.category_id.message}</p>
                )}
            </div>

            {selectedCategory && subcategories && subcategories.length > 0 && (
                <div className="space-y-2">
                    <Label htmlFor="subcategory">Subcategory (Optional)</Label>
                    <Select onValueChange={(value) => setValue('subcategory_id', value)}>
                        <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                            <SelectValue placeholder="Select subcategory" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                            {subcategories.map((subcategory) => (
                                <SelectItem key={subcategory.id} value={subcategory.id}>
                                    {subcategory.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                    id="date"
                    type="date"
                    {...register('date', { valueAsDate: true })}
                    className="bg-slate-800 border-slate-700 text-white"
                />
                {errors.date && (
                    <p className="text-sm text-red-400">{errors.date.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Input
                    id="description"
                    type="text"
                    placeholder="Coffee at Starbucks"
                    {...register('description')}
                    className="bg-slate-800 border-slate-700 text-white"
                />
            </div>

            <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                disabled={createExpense.isPending}
            >
                {createExpense.isPending ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Adding...
                    </>
                ) : (
                    'Add Expense'
                )}
            </Button>
        </form>
    );
}
