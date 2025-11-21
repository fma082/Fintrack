'use client';

import { useState } from 'react';
import { useCategories } from '@/hooks/useExpenses';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CategoryForm } from '@/components/categories/category-form';
import { CategoryList } from '@/components/categories/category-list';

export default function CategoriesPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { data: categories, isLoading } = useCategories();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Categories</h1>
                    <p className="text-slate-400 mt-1">Organize your expenses into categories</p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Category
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-slate-900 border-slate-700 text-white">
                        <DialogHeader>
                            <DialogTitle>Create New Category</DialogTitle>
                        </DialogHeader>
                        <CategoryForm onSuccess={() => setIsDialogOpen(false)} />
                    </DialogContent>
                </Dialog>
            </div>

            <Card className="bg-slate-900/50 border-slate-700 backdrop-blur">
                <CardHeader>
                    <CardTitle className="text-white">Your Categories</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
                        </div>
                    ) : categories && categories.length > 0 ? (
                        <CategoryList categories={categories} />
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-slate-400">No categories yet. Create your first category!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
