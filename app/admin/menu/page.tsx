'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import Image from 'next/image';
import styles from './page.module.css';

export default function AdminMenuPage() {
    const [menuItems, setMenuItems] = useState<any[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    // Form state
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Coffee');
    const [description, setDescription] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);

    const categories = ['Coffee', 'Hot Beverages', 'Cold Beverages', 'Milkshakes', 'Breakfast', 'Snacks', 'Desserts', 'Starter'];

    useEffect(() => {
        fetchMenuItems();

        // Real-time subscription
        const channel = supabase
            .channel('menu_items_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'menu_items' }, () => {
                fetchMenuItems();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    async function fetchMenuItems() {
        const { data } = await supabase
            .from('menu_items')
            .select('*')
            .order('category')
            .order('name');
        setMenuItems(data || []);
        setLoading(false);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setUploading(true);

        try {
            let imageUrl = editingItem?.image_url || '';

            // Upload image if provided
            if (imageFile) {
                const fileExt = imageFile.name.split('.').pop();
                const fileName = `${Date.now()}.${fileExt}`;
                const { data, error } = await supabase.storage
                    .from('menu-images')
                    .upload(fileName, imageFile);

                if (error) throw error;

                const { data: { publicUrl } } = supabase.storage
                    .from('menu-images')
                    .getPublicUrl(fileName);

                imageUrl = publicUrl;
            }

            const itemData = {
                name,
                price: parseFloat(price),
                category,
                description,
                image_url: imageUrl,
                available: true,
                updated_at: new Date().toISOString()
            };

            if (editingItem) {
                // Update existing item
                await supabase
                    .from('menu_items')
                    .update(itemData)
                    .eq('id', editingItem.id);
            } else {
                // Add new item
                await supabase
                    .from('menu_items')
                    .insert([{ ...itemData, created_at: new Date().toISOString() }]);
            }

            resetForm();
            setShowModal(false);
        } catch (error) {
            console.error('Error saving menu item:', error);
            alert('Failed to save menu item');
        } finally {
            setUploading(false);
        }
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setName(item.name);
        setPrice(item.price.toString());
        setCategory(item.category);
        setDescription(item.description || '');
        setShowModal(true);
    };

    const handleDelete = async (itemId: string) => {
        if (confirm('Are you sure you want to delete this item?')) {
            try {
                await supabase
                    .from('menu_items')
                    .delete()
                    .eq('id', itemId);
            } catch (error) {
                console.error('Error deleting item:', error);
                alert('Failed to delete item');
            }
        }
    };

    const toggleAvailability = async (item: any) => {
        try {
            await supabase
                .from('menu_items')
                .update({ available: !item.available })
                .eq('id', item.id);
        } catch (error) {
            console.error('Error toggling availability:', error);
        }
    };

    const resetForm = () => {
        setName('');
        setPrice('');
        setCategory('Coffee');
        setDescription('');
        setImageFile(null);
        setEditingItem(null);
    };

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
                            <div className={styles.header}>
                                <h1 className={styles.title}>Menu Management</h1>
                                <button
                                    className={styles.addButton}
                                    onClick={() => {
                                        resetForm();
                                        setShowModal(true);
                                    }}
                                >
                                    + Add New Item
                                </button>
                            </div>

                            {/* Menu Grid */}
                            <div className={styles.menuGrid}>
                                {menuItems.map((item) => (
                                    <div key={item.id} className={styles.menuCard}>
                                        <div className={styles.imageWrapper}>
                                            {item.image_url ? (
                                                <Image
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    fill
                                                    sizes="300px"
                                                    className={styles.image}
                                                />
                                            ) : (
                                                <div className={styles.placeholder}>🍽️</div>
                                            )}
                                            {!item.available && (
                                                <div className={styles.unavailable}>Unavailable</div>
                                            )}
                                        </div>

                                        <div className={styles.cardContent}>
                                            <h3>{item.name}</h3>
                                            <p className={styles.category}>{item.category}</p>
                                            <p className={styles.price}>₹{item.price}</p>

                                            <div className={styles.actions}>
                                                <button
                                                    onClick={() => toggleAvailability(item)}
                                                    className={`${styles.btn} ${item.available ? styles.btnDisable : styles.btnEnable}`}
                                                >
                                                    {item.available ? 'Disable' : 'Enable'}
                                                </button>
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className={`${styles.btn} ${styles.btnEdit}`}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className={styles.deleteBtn}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </main>
                </div>

                {/* Add/Edit Modal */}
                {showModal && (
                    <div className={styles.modal}>
                        <div className={styles.modalContent}>
                            <h2>{editingItem ? 'Edit' : 'Add'} Menu Item</h2>

                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label>Name *</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Price (₹) *</label>
                                    <input
                                        type="number"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required
                                        min="0"
                                        step="0.01"
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Category *</label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Description</label>
                                    <textarea
                                        rows={3}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                                        className={styles.fileInput}
                                    />
                                </div>

                                <div className={styles.modalActions}>
                                    <button
                                        type="button"
                                        className={styles.btnCancel}
                                        onClick={() => {
                                            setShowModal(false);
                                            resetForm();
                                        }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className={styles.btnSubmit}
                                        disabled={uploading}
                                    >
                                        {uploading ? 'Saving...' : 'Save Item'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </ProtectedRoute>
    );
}
