import { z } from 'zod';

// Auth schemas
export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

// Expense schemas
export const expenseSchema = z.object({
    amount: z.number().positive('Amount must be positive'),
    currency: z.string().min(3, 'Currency code required'),
    category_id: z.string().uuid('Invalid category'),
    subcategory_id: z.string().uuid('Invalid subcategory').optional(),
    date: z.date(),
    description: z.string().optional(),
});

// Category schemas
export const categorySchema = z.object({
    name: z.string().min(2, 'Category name must be at least 2 characters'),
    icon: z.string().min(1, 'Icon is required'),
});

// Subcategory schemas
export const subcategorySchema = z.object({
    name: z.string().min(2, 'Subcategory name must be at least 2 characters'),
    category_id: z.string().uuid('Invalid category'),
});

// Rule schemas
export const ruleSchema = z.object({
    condition: z.string().min(5, 'Condition must be at least 5 characters'),
    category_id: z.string().uuid('Invalid category').optional(),
    action_type: z.string().min(2, 'Action type is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ExpenseFormData = z.infer<typeof expenseSchema>;
export type CategoryFormData = z.infer<typeof categorySchema>;
export type SubcategoryFormData = z.infer<typeof subcategorySchema>;
export type RuleFormData = z.infer<typeof ruleSchema>;
