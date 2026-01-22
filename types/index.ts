// TypeScript type definitions for the café application

import { Timestamp } from 'firebase/firestore';

export interface MenuItem {
    id: string;
    name: string;
    price: number;
    category: string;
    imageUrl: string;
    description?: string;
    available: boolean;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

export interface Category {
    id: string;
    name: string;
    displayOrder: number;
}

export interface OrderItem {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'completed' | 'cancelled';

export interface Order {
    id: string;
    customerName: string;
    phoneNumber: string;
    tableNumber: string;
    email?: string;
    notes?: string;
    items: OrderItem[];
    totalAmount: number;
    status: OrderStatus;
    paymentMethod?: string;
    createdAt: Timestamp;
}

export interface AdminUser {
    uid: string;
    email: string;
    role: 'admin' | 'staff';
    createdAt: Timestamp;
}

export interface RevenueData {
    date: string;
    revenue: number;
}

export interface CategorySales {
    category: string;
    sales: number;
    color: string;
}
