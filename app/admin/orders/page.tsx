'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import styles from './page.module.css';

type OrderStatus = 'pending' | 'preparing' | 'completed' | 'cancelled';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [filter, setFilter] = useState<OrderStatus | 'all'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();

        // Real-time subscription
        const channel = supabase
            .channel('orders_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
                fetchOrders();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    async function fetchOrders() {
        const { data } = await supabase
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false });
        setOrders(data || []);
        setLoading(false);
    }

    const updateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
        try {
            const { error } = await supabase
                .from('orders')
                .update({ status: newStatus })
                .eq('id', orderId);

            if (error) throw error;
        } catch (error) {
            console.error('Error updating order:', error);
            alert('Failed to update order status');
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesFilter = filter === 'all' || order.status === filter;
        const matchesSearch = order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.phone_number.includes(searchTerm) ||
            order.id.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    if (loading) {
        return (
            <ProtectedRoute>
                <div className={styles.loading}>
                    <div className="spinner"></div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className={styles.page}>
                <AdminSidebar />

                <div className={styles.content}>
                    <AdminHeader />

                    <main className={styles.main}>
                        <div className={styles.container}>
                            <h1 className={styles.title}>Orders Management</h1>

                            {/* Filter & Search */}
                            <div className={styles.controls}>
                                <div className={styles.filters}>
                                    <button
                                        className={filter === 'all' ? styles.active : ''}
                                        onClick={() => setFilter('all')}
                                    >
                                        All ({orders.length})
                                    </button>
                                    <button
                                        className={filter === 'pending' ? styles.active : ''}
                                        onClick={() => setFilter('pending')}
                                    >
                                        Pending ({orders.filter(o => o.status === 'pending').length})
                                    </button>
                                    <button
                                        className={filter === 'preparing' ? styles.active : ''}
                                        onClick={() => setFilter('preparing')}
                                    >
                                        Preparing ({orders.filter(o => o.status === 'preparing').length})
                                    </button>
                                    <button
                                        className={filter === 'completed' ? styles.active : ''}
                                        onClick={() => setFilter('completed')}
                                    >
                                        Completed ({orders.filter(o => o.status === 'completed').length})
                                    </button>
                                </div>

                                <input
                                    type="text"
                                    placeholder="Search by customer, phone, or order ID..."
                                    className="input"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ maxWidth: '400px' }}
                                />
                            </div>

                            {/* Orders Grid */}
                            <div className={styles.ordersGrid}>
                                {filteredOrders.map((order) => (
                                    <div key={order.id} className={styles.orderCard}>
                                        <div className={styles.orderHeader}>
                                            <span className={styles.orderId}>#{order.id.substring(0, 8)}</span>
                                            <span className={`badge badge-${order.status}`}>{order.status}</span>
                                        </div>

                                        <div className={styles.orderInfo}>
                                            <div>
                                                <strong>{order.customer_name}</strong>
                                                <p>{order.phone_number}</p>
                                            </div>
                                            <div>
                                                <strong>Table {order.table_number}</strong>
                                                <p>{new Date(order.created_at).toLocaleString()}</p>
                                            </div>
                                        </div>

                                        <div className={styles.orderItems}>
                                            <strong>Items:</strong>
                                            {order.items.map((item: any, idx: number) => (
                                                <p key={idx}>{item.quantity}x {item.name} - ₹{item.price}</p>
                                            ))}
                                        </div>

                                        <div className={styles.orderFooter}>
                                            <span className={styles.total}>Total: ₹{order.total_amount}</span>

                                            <select
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                                                className={styles.statusSelect}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="preparing">Preparing</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </div>

                                        {order.notes && (
                                            <div className={styles.notes}>
                                                <strong>Notes:</strong> {order.notes}
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {filteredOrders.length === 0 && (
                                    <div className={styles.empty}>
                                        <p>No orders found.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
