'use client';

import { useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { Category } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { CategoryEditDialog } from './category-edit-dialog';
import { SubcategoryForm } from './subcategory-form';
import { SubcategoryList } from './subcategory-list';

interface CategoryListProps {
    categories: Category[];
}

export function CategoryList({ categories }: CategoryListProps) {
    const queryClient = useQueryClient();
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [addingSubcategoryTo, setAddingSubcategoryTo] = useState<string | null>(null);

    const deleteCategory = useMutation({
        mutationFn: async (id: string) => {
            const supabase = createClient();
            const { error } = await supabase.from('categories').delete().eq('id', id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });

    return (
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {categories.map((category) => (
                    <div
                        key={category.id}
                        className="flex flex-col p-4 rounded-lg border border-slate-700 bg-slate-800/30 hover:bg-slate-800/50 transition-colors"
                    >
                        {/* Category Header */}
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                                <div className="text-3xl">{category.icon}</div>
                                <div>
                                    <h3 className="font-semibold text-white">{category.name}</h3>
                                    <Badge variant="secondary" className="bg-slate-700 text-slate-300 text-xs mt-1">
                                        Category
                                    </Badge>
                                </div>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                                    onClick={() => setEditingCategory(category)}
                                >
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                    onClick={() => deleteCategory.mutate(category.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Subcategories */}
                        <SubcategoryList categoryId={category.id} />

                        {/* Add Subcategory Button */}
                        <Dialog
                            open={addingSubcategoryTo === category.id}
                            onOpenChange={(open) => setAddingSubcategoryTo(open ? category.id : null)}
                        >
                            <DialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-3 w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
                                >
                                    <Plus className="mr-2 h-3 w-3" />
                                    Add Subcategory
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-slate-900 border-slate-700 text-white">
                                <DialogHeader>
                                    <DialogTitle>Add Subcategory to {category.name}</DialogTitle>
                                </DialogHeader>
                                <SubcategoryForm
                                    categoryId={category.id}
                                    onSuccess={() => setAddingSubcategoryTo(null)}
                                />
                            </DialogContent>
                        </Dialog>
                    </div>
                ))}
            </div>

            {/* Edit Category Dialog */}
            {editingCategory && (
                <CategoryEditDialog
                    category={editingCategory}
                    open={!!editingCategory}
                    onOpenChange={(open) => !open && setEditingCategory(null)}
                />
            )}
        </>
    );
}
