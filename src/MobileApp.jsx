import React, { useState } from 'react';
import { useWaterData } from './hooks/useWaterData';
import MetricCard from './components/MetricCard';
import './index.css'; // Keep base styles, but we might override some layout things inline

const HomeIcon = () => (<span>🏠</span>);
const SettingsIcon = () => (<span>⚙️</span>);

const MobileApp = () => {
    const { tds, pressure, depth, temperature, turbidity, purity, status, lastUpdated } = useWaterData();
    const [activeTab, setActiveTab] = useState('home');
    const [isDarkMode, setIsDarkMode] = useState(true);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        if (isDarkMode) {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'home':
                return (
                    <div className="mobile-view home-view" style={{ padding: '20px', paddingBottom: '100px' }}>
                        <header style={{ marginBottom: '24px' }}>
                            <h1 style={{ fontSize: '28px', margin: 0 }}>My Water</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                                {lastUpdated ? new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Syncing...'}
                            </p>
                        </header>

                        <div style={{
                            background: 'var(--card-bg)',
                            borderRadius: '24px',
                            padding: '24px',
                            marginBottom: '20px',
                            border: '1px solid var(--card-border)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center'
                        }}>
                            <div style={{
                                width: '140px',
                                height: '140px',
                                borderRadius: '50%',
                                border: `6px solid ${status === 'Optimal' ? 'var(--accent-success)' : 'var(--accent-alert)'}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                                fontWeight: 'bold',
                                marginBottom: '16px',
                                boxShadow: '0 0 30px rgba(0,0,0,0.2)'
                            }}>
                                {status}
                            </div>
                            <h3 style={{ margin: 0, fontSize: '18px' }}>System Status</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                                Your water quality is currently {status.toLowerCase()}.
                            </p>
                        </div>

                        {/* Quick Glance */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ background: 'var(--card-bg)', padding: '16px', borderRadius: '20px', border: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '1px' }}>SYSTEM HEALTH</div>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: status === 'Optimal' ? 'var(--accent-success)' : 'var(--text-primary)' }}>{status}</div>
                            </div>
                        </div>

                        <h2 style={{ marginBottom: '16px', fontSize: '20px' }}>Sensor Data</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <MetricCard
                                title="Turbidity"
                                value={turbidity !== null && turbidity !== undefined ? Number(turbidity).toFixed(1) : null}
                                unit="NTU"
                                icon="🌊"
                                color="#48dbfb"
                                max={3000}
                            />
                            <MetricCard
                                title="TDS"
                                value={tds}
                                unit="ppm"
                                icon="💧"
                                color={tds < 150 ? 'var(--accent-success)' : 'var(--accent-alert)'}
                                max={500}
                            />
                            <MetricCard
                                title="Depth"
                                value={depth !== null && depth !== undefined ? Number(depth).toFixed(2) : null}
                                unit="m"
                                icon="📏"
                                color="var(--accent-blue)"
                                max={10}
                            />
                            <MetricCard
                                title="Temp"
                                value={temperature}
                                unit="°C"
                                icon="🌡️"
                                color="#FF9F1C"
                                max={50}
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
                    </div>
                );
            case 'settings':
                return (
                    <div className="mobile-view settings-view" style={{ padding: '20px', paddingBottom: '100px' }}>
                        <h2 style={{ marginBottom: '24px' }}>Settings</h2>

                        <div style={{
                            background: 'var(--card-bg)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            border: '1px solid var(--card-border)'
                        }}>
                            <div
                                onClick={toggleTheme}
                                style={{
                                    padding: '16px 20px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderBottom: '1px solid var(--card-border)',
                                    cursor: 'pointer'
                                }}
                            >
                                <span>Dark Mode</span>
                                <div style={{
                                    width: '40px',
                                    height: '24px',
                                    background: isDarkMode ? 'var(--accent-blue)' : '#ccc',
                                    borderRadius: '12px',
                                    position: 'relative',
                                    transition: 'background 0.3s'
                                }}>
                                    <div style={{
                                        width: '20px',
                                        height: '20px',
                                        background: 'white',
                                        borderRadius: '50%',
                                        position: 'absolute',
                                        top: '2px',
                                        left: isDarkMode ? '18px' : '2px',
                                        transition: 'left 0.3s'
                                    }} />
                                </div>
                            </div>
                            <div style={{ padding: '16px 20px' }}>
                                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>About</p>
                                <p style={{ fontWeight: 500 }}>Water Quality Monitor App</p>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>v1.0.0 (Mobile Build)</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '40px', textAlign: 'center' }}>
                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', letterSpacing: '1px' }}>MADE BY VIT CHENNAI</p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="mobile-app-shell" style={{
            maxWidth: '100%',
            minHeight: '100vh',
            background: 'var(--bg-color)',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-main)',
            position: 'relative'
        }}>
            {renderContent()}

            {/* Bottom Navigation Bar */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '80px',
                background: 'rgba(5, 10, 20, 0.8)', // Semi-transparent dark
                backdropFilter: 'blur(16px)',
                borderTop: '1px solid var(--card-border)',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                zIndex: 1000,
                paddingBottom: '10px' // Safe area for newer phones
            }}>
                <NavButton
                    active={activeTab === 'home'}
                    onClick={() => setActiveTab('home')}
                    icon={<HomeIcon />}
                    label="Home"
                />
                <NavButton
                    active={activeTab === 'settings'}
                    onClick={() => setActiveTab('settings')}
                    icon={<SettingsIcon />}
                    label="Settings"
                />
            </div>
        </div>
    );
};

const NavButton = ({ active, onClick, icon, label }) => (
    <button
        onClick={onClick}
        style={{
            background: 'none',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '8px',
            transition: 'color 0.3s'
        }}
    >
        <div style={{ fontSize: '24px' }}>{icon}</div>
        <span style={{ fontSize: '11px', fontWeight: active ? 600 : 400 }}>{label}</span>
    </button>
);

export default MobileApp;
