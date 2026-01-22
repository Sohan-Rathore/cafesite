'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <motion.nav
            className={styles.navbar}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoText}>Café Delight</span>
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/menu" className={styles.navLink}>Menu</Link>
                    <Link href="/order" className={`${styles.navLink} ${styles.orderBtn}`}>
                        Order Now
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
}
