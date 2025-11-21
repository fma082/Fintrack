export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  created_at: string;
}

export interface Subcategory {
  id: string;
  category_id: string;
  name: string;
  created_at: string;
}

export interface Expense {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  category_id: string;
  subcategory_id?: string;
  date: string;
  description?: string;
  created_at: string;
  category?: Category;
  subcategory?: Subcategory;
}

export interface Rule {
  id: string;
  user_id: string;
  condition: string;
  category_id?: string;
  action_type: string;
  created_at: string;
}

export interface ExpenseFormData {
  amount: number;
  currency: string;
  category_id: string;
  subcategory_id?: string;
  date: Date;
  description?: string;
}

export interface CategoryFormData {
  name: string;
  icon: string;
}

export interface SubcategoryFormData {
  name: string;
  category_id: string;
}

export interface RuleFormData {
  condition: string;
  category_id?: string;
  action_type: string;
}
