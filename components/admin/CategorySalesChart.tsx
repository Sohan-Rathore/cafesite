'use client';

interface CategorySalesChartProps {
    orders: any[];
}

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];

export default function CategorySalesChart({ orders }: CategorySalesChartProps) {
    // Aggregate sales by category
    const categoryData: { [key: string]: number } = {};

    orders.forEach(order => {
        if (order.items && Array.isArray(order.items)) {
            order.items.forEach((item: any) => {
                const category = item.category || 'General';
                categoryData[category] = (categoryData[category] || 0) + (Number(item.price) * Number(item.quantity));
            });
        }
    });

    const data = Object.entries(categoryData).map(([name, value]) => ({
        name,
        value
    }));

    // If no data, show placeholder
    if (data.length === 0) {
        return (
            <div style={{
                width: '100%',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#8b92a7'
            }}>
                No category data available
            </div>
        );
    }

    const total = data.reduce((sum, item) => sum + item.value, 0);
    const radius = 100;
    const cx = 300;
    const cy = 150;

    let currentAngle = -90; // Start from top

    return (
        <div style={{ width: '100%', height: '300px', position: 'relative' }}>
            <svg width="100%" height="100%" viewBox="0 0 600 300">
                {/* Donut chart */}
                {data.map((item, index) => {
                    const percentage = item.value / total;
                    const angle = percentage * 360;
                    const startAngle = currentAngle;
                    const endAngle = currentAngle + angle;

                    // Calculate arc path
                    const startRad = (startAngle * Math.PI) / 180;
                    const endRad = (endAngle * Math.PI) / 180;

                    const x1 = cx + radius * Math.cos(startRad);
                    const y1 = cy + radius * Math.sin(startRad);
                    const x2 = cx + radius * Math.cos(endRad);
                    const y2 = cy + radius * Math.sin(endRad);

                    const largeArc = angle > 180 ? 1 : 0;

                    const pathData = [
                        `M ${cx} ${cy}`,
                        `L ${x1} ${y1}`,
                        `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
                        'Z'
                    ].join(' ');

                    currentAngle = endAngle;

                    return (
                        <g key={index}>
                            <path
                                d={pathData}
                                fill={COLORS[index % COLORS.length]}
                                opacity="0.9"
                                style={{ cursor: 'pointer' }}
                            />
                        </g>
                    );
                })}

                {/* Center circle for donut effect */}
                <circle cx={cx} cy={cy} r={60} fill="rgba(22, 33, 62, 0.95)" />

                {/* Total in center */}
                <text
                    x={cx}
                    y={cy - 10}
                    textAnchor="middle"
                    fill="#8b92a7"
                    fontSize="14"
                >
                    Total
                </text>
                <text
                    x={cx}
                    y={cy + 15}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="20"
                    fontWeight="700"
                >
                    ₹{total.toLocaleString()}
                </text>
            </svg>

            {/* Legend */}
            <div style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
            }}>
                {data.map((item, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '3px',
                            background: COLORS[index % COLORS.length]
                        }} />
                        <span style={{ color: '#8b92a7', fontSize: '13px' }}>
                            {item.name}
                        </span>
                        <span style={{ color: '#ffffff', fontSize: '13px', fontWeight: '600' }}>
                            ₹{item.value.toLocaleString()}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
