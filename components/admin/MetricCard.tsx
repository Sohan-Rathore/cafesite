'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import styles from './MetricCard.module.css';

interface MetricCardProps {
    title: string;
    value: string;
    trend?: string;
    positive?: boolean;
}

export default function MetricCard({ title, value, trend, positive }: MetricCardProps) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        // Animate number if it's numeric
        const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ''));
        if (!isNaN(numericValue)) {
            let start = 0;
            const duration = 1000;
            const increment = numericValue / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= numericValue) {
                    setDisplayValue(numericValue);
                    clearInterval(timer);
                } else {
                    setDisplayValue(start);
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [value]);

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h4 className={styles.title}>{title}</h4>
            <p className={styles.value}>{value}</p>
            {trend && (
                <span className={`${styles.trend} ${positive ? styles.positive : styles.negative}`}>
                    {trend}
                </span>
            )}
        </motion.div>
    );
}
