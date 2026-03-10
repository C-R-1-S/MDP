import React, { useState, useEffect } from 'react';
import { useWaterData } from '../hooks/useWaterData';
import MetricCard from './MetricCard';

const Dashboard = () => {
    const { tds, pressure, depth, temperature, turbidity, purity, status, lastUpdated } = useWaterData();
    const [isDarkMode, setIsDarkMode] = useState(true);

    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.remove('light-mode');
        } else {
            document.body.classList.add('light-mode');
        }
    }, [isDarkMode]);

    const toggleTheme = () => setIsDarkMode(prev => !prev);

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div className="title-group">
                    <h1>Water Quality Monitor</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>System Status: <span style={{ color: status === 'Optimal' ? 'var(--accent-success)' : status === 'Waiting...' ? 'var(--text-secondary)' : 'var(--accent-alert)', fontWeight: 'bold' }}>{status}</span></p>
                </div>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ textAlign: 'right', fontSize: '14px', color: 'var(--text-secondary)' }}>
                        Last Update: {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'Waiting...'}
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="theme-toggle"
                    >
                        {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </button>
                </div>
            </header>

            <div className="grid-metrics">
                {/* Main Metrics */}
                <MetricCard
                    title="TDS Level"
                    value={tds}
                    unit="ppm"
                    icon="💧"
                    color={tds < 150 ? 'var(--accent-success)' : 'var(--accent-alert)'}
                    max={500}
                />
                <MetricCard
                    title="Tank Depth"
                    value={depth !== null && depth !== undefined ? Number(depth).toFixed(2) : null}
                    unit="m"
                    icon="📏"
                    color="var(--accent-blue)"
                    max={10}
                />
                <MetricCard
                    title="Turbidity"
                    value={turbidity !== null && turbidity !== undefined ? Number(turbidity).toFixed(1) : null}
                    unit="NTU"
                    icon="🌊"
                    color="#48dbfb"
                    max={3000}
                />
                <MetricCard
                    title="Temperature"
                    value={temperature}
                    unit="°C"
                    icon="🌡️"
                    color="#FF9F1C"
                    max={50} // 50 deg C max for regular water
                />
                <MetricCard
                    title="Pressure"
                    value={pressure !== null && pressure !== undefined ? Number(pressure).toFixed(1) : null}
                    unit="kPa"
                    icon="⏱️"
                    color="#FF5A5F"
                    max={200}
                />
                <MetricCard
                    title="Purity"
                    value={purity}
                    unit="%"
                    icon="✨"
                    color="var(--accent-success)"
                    max={100}
                />
            </div>

            {/* Detailed Visualizations Grid */}
            <div className="grid-visuals">

                {/* Depth / Tank Level - Using a simple visualization here inside a card-like container */}
                <div style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '24px',
                    padding: '24px',
                    backdropFilter: 'var(--glass-backdrop)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <h3 style={{ alignSelf: 'flex-start', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>Tank Depth</h3>
                    <div style={{
                        position: 'relative',
                        width: '150px',
                        height: '200px',
                        border: '4px solid rgba(255,255,255,0.2)',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        background: 'rgba(0,0,0,0.3)'
                    }}>
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: `${depth || 0}%`,
                            background: 'linear-gradient(to top, var(--accent-blue), var(--accent-cyan))',
                            transition: 'height 1s ease-in-out',
                            boxShadow: '0 0 20px var(--accent-blue)'
                        }}>
                            {/* Water surface animation could go here */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '10px',
                                background: 'rgba(255,255,255,0.3)',
                            }} />
                        </div>
                        <div style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 2,
                            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                            fontWeight: 'bold',
                            fontSize: '24px'
                        }}>
                            {depth !== null && depth !== undefined ? `${Number(depth).toFixed(2)}m` : '--'}
                        </div>
                    </div>
                </div>

                {/* Maybe a graph placeholder or another stat */}
                <div style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '24px',
                    padding: '24px',
                    backdropFilter: 'var(--glass-backdrop)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center'
                }}>
                    <h3 style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>System Health</h3>
                    <div style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        border: `4px solid ${status === 'Optimal' ? 'var(--accent-success)' : status === 'Waiting...' ? 'var(--text-secondary)' : 'var(--accent-alert)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        color: status === 'Optimal' ? 'var(--accent-success)' : status === 'Waiting...' ? 'var(--text-secondary)' : 'var(--accent-alert)',
                        boxShadow: `0 0 30px ${status === 'Optimal' ? 'var(--accent-success)' : status === 'Waiting...' ? 'rgba(255,255,255,0.1)' : 'var(--accent-alert)'}40`
                    }}>
                        {status}
                    </div>
                    <p style={{ marginTop: '16px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                        {status === 'Optimal' ? 'All metrics within safe parameters.' : status === 'Waiting...' ? 'Waiting for sensor data...' : 'Attention required for some metrics.'}
                    </p>
                </div>

            </div>

            {/* Footer */}
            <div className="footer-section">
                <p style={{ fontSize: '14px', marginBottom: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>Made for MDP</p>
                <p style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-primary)' }}>2025 Batch</p>
                <p style={{ fontSize: '18px', fontWeight: 'bold', background: 'linear-gradient(to right, var(--accent-cyan), var(--accent-blue))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VIT CHENNAI</p>
            </div>

            {/* Bottom Clock */}
            <div className="clock-widget">
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {currentTime.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
