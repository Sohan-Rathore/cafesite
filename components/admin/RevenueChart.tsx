'use client';

interface RevenueChartProps {
    orders: any[];
}

export default function RevenueChart({ orders }: RevenueChartProps) {
    // Get last 7 days revenue
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return date;
    });

    const data = last7Days.map(date => {
        const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

        const dayOrders = orders.filter(order => {
            // Parse the created_at string from Supabase
            const orderDate = new Date(order.created_at);
            return orderDate >= dayStart && orderDate < dayEnd;
        });

        const revenue = dayOrders.reduce((sum, order) => sum + Number(order.total_amount), 0);

        return {
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            revenue
        };
    });

    return (
        <div style={{ width: '100%', height: '300px', position: 'relative' }}>
            <svg width="100%" height="100%" viewBox="0 0 600 300">
                {/* Chart background grid */}
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    </pattern>
                </defs>
                <rect width="600" height="300" fill="url(#grid)" />

                {/* Bars */}
                {data.map((item, index) => {
                    const maxRevenue = Math.max(...data.map(d => d.revenue), 1);
                    const barHeight = (item.revenue / maxRevenue) * 220;
                    const barWidth = 60;
                    const x = 60 + index * 80;
                    const y = 250 - barHeight;

                    return (
                        <g key={index}>
                            {/* Bar */}
                            <rect
                                x={x}
                                y={y}
                                width={barWidth}
                                height={barHeight}
                                fill="url(#barGradient)"
                                rx="8"
                                opacity="0.9"
                            />
                            {/* Label */}
                            <text
                                x={x + barWidth / 2}
                                y="270"
                                textAnchor="middle"
                                fill="#8b92a7"
                                fontSize="12"
                            >
                                {item.date}
                            </text>
                            {/* Value */}
                            <text
                                x={x + barWidth / 2}
                                y={y - 8}
                                textAnchor="middle"
                                fill="#ffffff"
                                fontSize="12"
                                fontWeight="600"
                            >
                                ₹{item.revenue}
                            </text>
                        </g>
                    );
                })}

                {/* Gradient definition */}
                <defs>
                    <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#667eea" />
                        <stop offset="100%" stopColor="#764ba2" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
}
