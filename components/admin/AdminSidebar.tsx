'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from '@/lib/auth';
import styles from './AdminSidebar.module.css';

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await signOut();
        router.push('/admin/login');
    };

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <div className={styles.logoIcon}>☕</div>
            </div>

            <nav className={styles.nav}>
                <Link
                    href="/admin/dashboard"
                    className={`${styles.navItem} ${pathname === '/admin/dashboard' ? styles.active : ''}`}
                    title="Dashboard"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor" />
                    </svg>
                </Link>

                <Link
                    href="/admin/orders"
                    className={`${styles.navItem} ${pathname === '/admin/orders' ? styles.active : ''}`}
                    title="Orders"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor" />
                    </svg>
                </Link>

                <Link
                    href="/admin/menu"
                    className={`${styles.navItem} ${pathname === '/admin/menu' ? styles.active : ''}`}
                    title="Menu"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor" />
                    </svg>
                </Link>
            </nav>

            <div className={styles.bottom}>
                <button
                    onClick={handleLogout}
                    className={styles.logoutBtn}
                    title="Logout"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" fill="currentColor" />
                    </svg>
                </button>
            </div>
        </aside>
    );
}
