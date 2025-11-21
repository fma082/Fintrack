'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { categorySchema, type CategoryFormData } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

const ICON_OPTIONS = ['🍔', '🚗', '🏠', '💡', '🎮', '✈️', '🏥', '📚', '🛒', '💰', '🎬', '☕'];

interface CategoryFormProps {
    onSuccess?: () => void;
}

export function CategoryForm({ onSuccess }: CategoryFormProps) {
    const [selectedIcon, setSelectedIcon] = useState('🍔');
    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<CategoryFormData>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            icon: '🍔',
        },
    });

    const createCategory = useMutation({
        mutationFn: async (data: CategoryFormData) => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) throw new Error('Not authenticated');

            const { error } = await supabase.from('categories').insert({
                user_id: user.id,
                name: data.name,
                icon: data.icon,
            });

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            reset();
            onSuccess?.();
        },
    });

    const onSubmit = (data: CategoryFormData) => {
        createCategory.mutate({ ...data, icon: selectedIcon });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Category Name</Label>
                <Input
                    id="name"
                    type="text"
                    placeholder="Food & Dining"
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

            <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                disabled={createCategory.isPending}
            >
                {createCategory.isPending ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating...
                    </>
                ) : (
                    'Create Category'
                )}
            </Button>
        </form>
    );
}
