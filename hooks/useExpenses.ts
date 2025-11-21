'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import type { Expense, Category, Subcategory, CategoryFormData, SubcategoryFormData } from '@/types';

export function useExpenses() {
    return useQuery({
        queryKey: ['expenses'],
        queryFn: async () => {
            const supabase = createClient();
            const { data, error } = await supabase
                .from('expenses')
                .select(`
          *,
          category:categories(*),
          subcategory:subcategories(*)
        `)
                .order('date', { ascending: false });

            if (error) throw error;
            return data as Expense[];
        },
    });
}

export function useCategories() {
    return useQuery({
        queryKey: ['categories'],
        queryFn: async () => {
            const supabase = createClient();
            const { data, error } = await supabase
                .from('categories')
                .select('*')
                .order('name');

            if (error) throw error;
            return data as Category[];
        },
    });
}

export function useSubcategories(categoryId?: string) {
    return useQuery({
        queryKey: ['subcategories', categoryId],
        queryFn: async () => {
            if (!categoryId) return [];

            const supabase = createClient();
            const { data, error } = await supabase
                .from('subcategories')
                .select('*')
                .eq('category_id', categoryId)
                .order('name');

            if (error) throw error;
            return data as Subcategory[];
        },
        enabled: !!categoryId,
    });
}

export function useAllSubcategories() {
    return useQuery({
        queryKey: ['subcategories'],
        queryFn: async () => {
            const supabase = createClient();
            const { data, error } = await supabase
                .from('subcategories')
                .select('*, category:categories(*)')
                .order('name');

            if (error) throw error;
            return data as Subcategory[];
        },
    });
}

// Category mutations
export function useUpdateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<CategoryFormData> }) => {
            const supabase = createClient();
            const { error } = await supabase
                .from('categories')
                .update(data)
                .eq('id', id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
        },
    });
}

// Subcategory mutations
export function useCreateSubcategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: SubcategoryFormData & { category_id: string }) => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) throw new Error('Not authenticated');

            const { error } = await supabase.from('subcategories').insert({
                user_id: user.id,
                category_id: data.category_id,
                name: data.name,
            });

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subcategories'] });
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
        },
    });
}

export function useUpdateSubcategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<SubcategoryFormData> }) => {
            const supabase = createClient();
            const { error } = await supabase
                .from('subcategories')
                .update(data)
                .eq('id', id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subcategories'] });
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
        },
    });
}

export function useDeleteSubcategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const supabase = createClient();
            const { error } = await supabase
                .from('subcategories')
                .delete()
                .eq('id', id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['subcategories'] });
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
        },
    });
}
