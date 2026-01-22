'use client';

import { useRef } from 'react';
import Image from 'next/image';
import styles from './GallerySection.module.css';
import { motion } from 'framer-motion';

const galleryImages = [
    { id: 1, title: 'Latte Art Perfection', image: '/gallery/cafe-1.png' },
    { id: 2, title: 'Coffee Time Vibes', image: '/gallery/cafe-2.jpg' },
    { id: 3, title: 'Foodie Paradise', image: '/gallery/cafe-3.png' },
    { id: 4, title: 'Gourmet Delights', image: '/gallery/cafe-4.jpg' },
    { id: 5, title: 'Indian Cuisine', image: '/gallery/cafe-5.jpg' },
    { id: 7, title: 'Authentic Thali Platter', image: '/gallery/cafe-7.png' },
    { id: 8, title: 'Oreo Shake Delight', image: '/gallery/cafe-8.png' },
];

export default function GallerySection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
        <section className={styles.section}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.badge}>Aesthetic Vibes</span>
                    <h2 className={styles.title}>Café Moodboard</h2>
                    <p className={styles.subtitle}>Discover the aesthetic vibes of Café Delight</p>
                </motion.div>
            </div>

            <div className={styles.galleryWrapper} ref={scrollContainerRef}>
                <div className={styles.scrollContainer}>
                    <div className={styles.gallery}>
                        {/* Repeat images 3 times for seamless infinite scroll */}
                        {[...galleryImages, ...galleryImages, ...galleryImages].map((item, index) => (
                            <div key={`${item.id}-${index}`} className={styles.galleryItem}>
                                <div className={styles.card}>
                                    <div className={styles.imageWrapper}>
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="400px"
                                            className={styles.image}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
