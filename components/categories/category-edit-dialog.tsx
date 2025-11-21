'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateCategory } from '@/hooks/useExpenses';
import { categorySchema, type CategoryFormData } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import type { Category } from '@/types';

const ICON_OPTIONS = ['🍔', '🚗', '🏠', '💡', '🎮', '✈️', '🏥', '📚', '🛒', '💰', '🎬', '☕', '🐱', '🎉', '🍋', '🥊', '🍷', '🍺', '🎨', '🎵', '🛻', '🏄'];

interface CategoryEditDialogProps {
    category: Category;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CategoryEditDialog({ category, open, onOpenChange }: CategoryEditDialogProps) {
    const [selectedIcon, setSelectedIcon] = useState(category.icon);
    const updateCategory = useUpdateCategory();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CategoryFormData>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            name: category.name,
            icon: category.icon,
        },
    });

    const onSubmit = (data: CategoryFormData) => {
        updateCategory.mutate(
            { id: category.id, data: { ...data, icon: selectedIcon } },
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
                    <DialogTitle>Edit Category</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Category Name</Label>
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

                    <div className="space-y-2">
                        <Label>Select Icon</Label>
                        <div className="grid grid-cols-6 gap-2">
                            {ICON_OPTIONS.map((icon) => (
                                <button
                                    key={icon}
                                    type="button"
                                    onClick={() => setSelectedIcon(icon)}
                                    className={`p-3 text-2xl rounded-lg border-2 transition-all ${selectedIcon === icon
                                        ? 'border-purple-500 bg-purple-500/20'
                                        : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                                        }`}
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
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
                            disabled={updateCategory.isPending}
                        >
                            {updateCategory.isPending ? (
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
