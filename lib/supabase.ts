import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type MenuItem = {
    id: string;
    name: string;
    price: number;
    category: string;
    description?: string;
    image_url?: string;
    available: boolean;
    created_at: string;
    updated_at: string;
};

export type Category = {
    id: string;
    name: string;
    display_order: number;
};

export type Order = {
    id: string;
    customer_name: string;
    phone_number: string;
    table_number: string;
    email?: string;
    notes?: string;
    items: Array<{
        id: string;
        name: string;
        price: number;
        quantity: number;
    }>;
    total_amount: number;
    status: 'pending' | 'preparing' | 'completed' | 'cancelled';
    created_at: string;
};
