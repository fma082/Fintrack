'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateSubcategory } from '@/hooks/useExpenses';
import { subcategorySchema, type SubcategoryFormData } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

interface SubcategoryFormProps {
    categoryId: string;
    onSuccess?: () => void;
}

export function SubcategoryForm({ categoryId, onSuccess }: SubcategoryFormProps) {
    const createSubcategory = useCreateSubcategory();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<SubcategoryFormData>({
        resolver: zodResolver(subcategorySchema),
        defaultValues: {
            category_id: categoryId,
        },
    });

    const onSubmit = (data: SubcategoryFormData) => {
        createSubcategory.mutate(
            { ...data, category_id: categoryId },
            {
                onSuccess: () => {
                    reset();
                    onSuccess?.();
                },
            }
        );
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Subcategory Name</Label>
                <Input
                    id="name"
                    type="text"
                    placeholder="e.g., Groceries, Restaurants"
                    {...register('name')}
                    className="bg-slate-800 border-slate-700 text-white"
                />
                {errors.name && (
                    <p className="text-sm text-red-400">{errors.name.message}</p>
                )}
            </div>

            <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                disabled={createSubcategory.isPending}
            >
                {createSubcategory.isPending ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating...
                    </>
                ) : (
                    'Create Subcategory'
                )}
            </Button>
        </form>
    );
}
