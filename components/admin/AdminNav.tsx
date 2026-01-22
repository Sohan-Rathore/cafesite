'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import styles from './AdminNav.module.css';

export default function AdminNav() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await signOut();
        router.push('/admin/login');
    };

    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <span>Café Admin</span>
                </div>

                <div className={styles.navLinks}>
                    <Link
                        href="/admin/dashboard"
                        className={pathname === '/admin/dashboard' ? styles.active : ''}
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/admin/orders"
                        className={pathname === '/admin/orders' ? styles.active : ''}
                    >
                        Orders
                    </Link>
                    <Link
                        href="/admin/menu"
                        className={pathname === '/admin/menu' ? styles.active : ''}
                    >
                        Menu
                    </Link>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
