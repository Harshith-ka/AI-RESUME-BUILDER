import { Moon, Sun, Monitor, Trash2, Download } from 'lucide-react';

export const Settings = () => {
    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Settings</h1>
                <p style={{ color: 'var(--text-muted)' }}>Configure your editor and data preferences.</p>
            </header>

            <div style={{ display: 'grid', gap: '2rem' }}>
                <SettingsSection title="Appearance" description="Customize how the application looks for you.">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 500 }}>Theme</span>
                            <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '4px', borderRadius: '8px', gap: '4px' }}>
                                <ThemeBtn icon={<Sun size={16} />} active />
                                <ThemeBtn icon={<Moon size={16} />} />
                                <ThemeBtn icon={<Monitor size={16} />} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 500 }}>Primary Brand Color</span>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <ColorCircle color="#6366f1" active />
                                <ColorCircle color="#ec4899" />
                                <ColorCircle color="#22c55e" />
                                <ColorCircle color="#f59e0b" />
                            </div>
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection title="Data Management" description="Export or delete your local documents.">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button className="btn" style={{
                            justifyContent: 'flex-start', background: 'transparent',
                            color: 'var(--text-primary)', border: '1px solid var(--border-color)'
                        }}>
                            <Download size={18} style={{ marginRight: '0.75rem' }} />
                            Export All Resumes (JSON)
                        </button>
                        <button className="btn" style={{
                            justifyContent: 'flex-start', background: '#fee2e2',
                            color: '#ef4444', border: '1px solid #fecaca'
                        }}>
                            <Trash2 size={18} style={{ marginRight: '0.75rem' }} />
                            Clear All Local Data
                        </button>
                    </div>
                </SettingsSection>
            </div>
        </div>
    );
};

const SettingsSection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
    <section style={{
        background: 'var(--bg-paper)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        padding: '2rem'
    }}>
        <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>{title}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{description}</p>
        </div>
        {children}
    </section>
);

const ThemeBtn = ({ icon, active }: { icon: any, active?: boolean }) => (
    <button style={{
        padding: '8px 12px',
        border: 'none',
        background: active ? 'white' : 'transparent',
        borderRadius: '6px',
        cursor: 'pointer',
        boxShadow: active ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
        color: active ? 'var(--color-primary)' : 'var(--text-muted)'
    }}>
        {icon}
    </button>
);

const ColorCircle = ({ color, active }: { color: string, active?: boolean }) => (
    <div style={{
        width: '24px', height: '24px',
        background: color, borderRadius: '50%',
        cursor: 'pointer',
        border: active ? '3px solid white' : 'none',
        outline: active ? '2px solid var(--color-primary)' : 'none'
    }} />
);
