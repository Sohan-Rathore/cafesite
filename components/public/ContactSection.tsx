'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './ContactSection.module.css';

export default function ContactSection() {
    return (
        <footer className={styles.footer}>
            <div className={styles.topSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.header}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className={styles.title}>Visit Us Today</h2>
                        <p className={styles.subtitle}>Experience the warmth and flavor that makes Café Delight special</p>
                    </motion.div>

                    <motion.div
                        className={styles.infoGrid}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className={styles.infoCard}>
                            <div className={styles.iconCircle}>
                                <span className={styles.icon}>📍</span>
                            </div>
                            <h3>Location</h3>
                            <p>Sector 29, Gurgaon</p>
                            <p>Haryana, India</p>
                        </div>

                        <div className={styles.infoCard}>
                            <div className={styles.iconCircle}>
                                <span className={styles.icon}>🕐</span>
                            </div>
                            <h3>Hours</h3>
                            <p>Monday - Friday</p>
                            <p>8:00 AM - 10:00 PM</p>
                            <p className={styles.small}>Weekends: 9:00 AM - 11:00 PM</p>
                        </div>

                        <div className={styles.infoCard}>
                            <div className={styles.iconCircle}>
                                <span className={styles.icon}>📞</span>
                            </div>
                            <h3>Contact</h3>
                            <p>+91 98765 43210</p>
                            <p>hello@cafedelight.com</p>
                        </div>

                        <div className={styles.infoCard}>
                            <div className={styles.iconCircle}>
                                <span className={styles.icon}>✨</span>
                            </div>
                            <h3>Follow Us</h3>
                            <div className={styles.social}>
                                <a href="#" aria-label="Instagram">Instagram</a>
                                <a href="#" aria-label="Facebook">Facebook</a>
                                <a href="#" aria-label="Twitter">Twitter</a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className={styles.bottomSection}>
                <div className={styles.container}>
                    <div className={styles.footerContent}>
                        <div className={styles.brandSection}>
                            <div className={styles.logo}>
                                <span className={styles.logoEmoji}>☕</span>
                                <span className={styles.logoText}>Café Delight</span>
                            </div>
                            <p className={styles.tagline}>Brewing happiness, one cup at a time</p>
                        </div>

                        <div className={styles.linksSection}>
                            <div className={styles.linkGroup}>
                                <h4>Quick Links</h4>
                                <Link href="/">Home</Link>
                                <Link href="/menu">Menu</Link>
                                <Link href="/order">Order Now</Link>
                                <Link href="/admin/login">Admin</Link>
                            </div>
                        </div>
                    </div>

                    <div className={styles.copyright}>
                        <p>© 2026 Café Delight. All rights reserved.</p>
                        <p>Made with ❤️ and ☕</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
