import { useAuthStore } from '../auth/AuthStore';
import { User, Mail, Shield, Calendar } from 'lucide-react';
import { useState } from 'react';

export const Profile = () => {
    const { currentUser, loginGuest } = useAuthStore();
    const [name, setName] = useState(currentUser?.name || '');
    const [isSaving, setIsSaving] = useState(false);

    if (!currentUser) return <div style={{ padding: '2rem' }}>Loading...</div>;

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const response = await fetch(`/api/users/${currentUser.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });
            if (response.ok) {
                // Refresh local state by calling loginGuest or manually updating store
                await loginGuest();
                alert('Profile updated successfully!');
            }
        } catch (err) {
            console.error("Error saving profile:", err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Profile Settings</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your account and preferences.</p>
            </header>

            <div style={{ display: 'grid', gap: '2rem' }}>
                <section style={{
                    background: 'var(--bg-paper)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '2rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                        <div style={{
                            width: '100px', height: '100px',
                            borderRadius: '50%',
                            background: 'var(--color-primary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white', fontSize: '2.5rem', fontWeight: 700
                        }}>
                            {name.charAt(0)}
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{name}</h2>
                            <p style={{ color: 'var(--text-muted)' }}>{currentUser.isGuest ? 'Guest Account' : 'Member'}</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ padding: '1.25rem', background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                <User size={18} />
                                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Display Name</span>
                            </div>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{
                                    width: '100%', padding: '8px', borderRadius: '6px',
                                    border: '1px solid var(--border-color)', background: 'white',
                                    fontSize: '1rem', fontWeight: 600
                                }}
                            />
                        </div>
                        <InfoCard icon={<Mail size={18} />} label="Email Address" value="guest@builder.ai" />
                        <InfoCard icon={<Shield size={18} />} label="Account Status" value={currentUser.isGuest ? 'Temporary' : 'Verified'} />
                        <InfoCard icon={<Calendar size={18} />} label="Joined" value={new Date(currentUser.createdAt).toLocaleDateString()} />
                    </div>
                </section>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button className="btn" style={{ background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>
                        Deactivate Account
                    </button>
                    <button className="btn" onClick={handleSave} disabled={isSaving}>
                        {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const InfoCard = ({ icon, label, value }: { icon: any, label: string, value: string }) => (
    <div style={{
        padding: '1.25rem',
        background: 'var(--bg-secondary)',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            {icon}
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</span>
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 600 }}>{value}</div>
    </div>
);
