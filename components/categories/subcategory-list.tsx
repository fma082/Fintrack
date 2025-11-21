'use client';

import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDeleteSubcategory, useSubcategories } from '@/hooks/useExpenses';
import { SubcategoryEditDialog } from './subcategory-edit-dialog';
import type { Subcategory } from '@/types';

interface SubcategoryListProps {
    categoryId: string;
}

export function SubcategoryList({ categoryId }: SubcategoryListProps) {
    const { data: subcategories, isLoading } = useSubcategories(categoryId);
    const deleteSubcategory = useDeleteSubcategory();
    const [editingSubcategory, setEditingSubcategory] = useState<Subcategory | null>(null);

    if (isLoading) return null;
    if (!subcategories || subcategories.length === 0) return null;

    return (
        <>
            <div className="mt-3 space-y-2 pl-4 border-l-2 border-slate-700">
                {subcategories.map((subcategory) => (
                    <div
                        key={subcategory.id}
                        className="flex items-center justify-between p-2 rounded-md bg-slate-800/30 hover:bg-slate-800/50 transition-colors"
                    >
                        <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="bg-slate-700/50 text-slate-300 border-slate-600 text-xs">
                                {subcategory.name}
                            </Badge>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-slate-400 hover:text-purple-400 hover:bg-purple-500/10"
                                onClick={() => setEditingSubcategory(subcategory)}
                            >
                                <Pencil className="h-3 w-3" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                                onClick={() => deleteSubcategory.mutate(subcategory.id)}
                            >
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            {editingSubcategory && (
                <SubcategoryEditDialog
                    subcategory={editingSubcategory}
                    open={!!editingSubcategory}
                    onOpenChange={(open) => !open && setEditingSubcategory(null)}
                />
            )}
        </>
    );
}
