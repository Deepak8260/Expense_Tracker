export interface User {
    id: string;
    email: string;
    full_name?: string;
    avatar_url?: string;
    currency: string;
    created_at: string;
    updated_at: string;
}

export interface Category {
    id: string;
    user_id: string;
    name: string;
    icon?: string;
    color?: string;
    type: 'expense' | 'income';
    budget_limit?: number;
    is_default: boolean;
    created_at: string;
}

export interface Transaction {
    id: string;
    user_id: string;
    category_id?: string;
    category?: Category;
    amount: number;
    type: 'expense' | 'income';
    description?: string;
    date: string;
    payment_method?: string;
    tags?: string[];
    receipt_url?: string;
    is_recurring: boolean;
    recurring_id?: string;
    created_at: string;
    updated_at: string;
}

export interface RecurringTemplate {
    id: string;
    user_id: string;
    category_id?: string;
    category?: Category;
    amount: number;
    type: 'expense' | 'income';
    description?: string;
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
    start_date: string;
    end_date?: string;
    payment_method?: string;
    is_active: boolean;
    created_at: string;
}

export interface Budget {
    id: string;
    user_id: string;
    category_id: string;
    category?: Category;
    amount: number;
    period: 'weekly' | 'monthly' | 'yearly';
    start_date: string;
    created_at: string;
}

export interface DashboardStats {
    totalIncome: number;
    totalExpenses: number;
    netSavings: number;
    budgetUsed: number;
    budgetTotal: number;
}
