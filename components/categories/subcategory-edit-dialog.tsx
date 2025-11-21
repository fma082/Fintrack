'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateSubcategory } from '@/hooks/useExpenses';
import { subcategorySchema, type SubcategoryFormData } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import type { Subcategory } from '@/types';

interface SubcategoryEditDialogProps {
    subcategory: Subcategory;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function SubcategoryEditDialog({ subcategory, open, onOpenChange }: SubcategoryEditDialogProps) {
    const updateSubcategory = useUpdateSubcategory();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SubcategoryFormData>({
        resolver: zodResolver(subcategorySchema),
        defaultValues: {
            name: subcategory.name,
            category_id: subcategory.category_id,
        },
    });

    const onSubmit = (data: SubcategoryFormData) => {
        updateSubcategory.mutate(
            { id: subcategory.id, data: { name: data.name } },
            {
                onSuccess: () => {
                    onOpenChange(false);
                },
            }
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-slate-900 border-slate-700 text-white">
                <DialogHeader>
                    <DialogTitle>Edit Subcategory</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Subcategory Name</Label>
                        <Input
                            id="name"
                            type="text"
                            {...register('name')}
                            className="bg-slate-800 border-slate-700 text-white"
                        />
                        {errors.name && (
                            <p className="text-sm text-red-400">{errors.name.message}</p>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                            disabled={updateSubcategory.isPending}
                        >
                            {updateSubcategory.isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
