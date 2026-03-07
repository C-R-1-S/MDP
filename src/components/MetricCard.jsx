import React from 'react';

const MetricCard = ({ title, value, unit, icon, color = 'var(--accent-cyan)', max = 100 }) => {
    return (
        <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
            borderRadius: '24px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
            backdropFilter: 'var(--glass-backdrop)',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
            cursor: 'default',
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: color,
                opacity: 0.1,
                borderRadius: '50%',
                filter: 'blur(30px)'
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '24px', color: color }}>{icon}</span>
                <h3 style={{ fontSize: '14px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h3>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                    {value !== null ? value : '--'}
                </span>
                <span style={{ fontSize: '18px', color: 'var(--text-secondary)' }}>{unit}</span>
            </div>

            {/* Progress Bar for context */}
            <div style={{ marginTop: '20px', width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                    width: `${value !== null ? Math.min(100, (value / max) * 100) : 0}%`,
                    height: '100%',
                    background: color,
                    borderRadius: '3px',
                    transition: 'width 1s ease-in-out'
                }} />
            </div>
        </div>
    );
};

export default MetricCard;
