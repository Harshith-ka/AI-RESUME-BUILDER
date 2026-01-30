import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Trash2, Clock, Search, Sparkles, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../auth/AuthStore';
import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Resume {
    id: string;
    title: string;
    updatedAt: number;
    userId: number;
    content: any;
    thumbnail?: string;
}

export const Dashboard = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuthStore();
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (currentUser?.id) {
            fetchResumes();
        }
    }, [currentUser?.id]);

    const fetchResumes = async () => {
        try {
            const response = await fetch(`/api/resumes?userId=${currentUser?.id}`);
            const data = await response.json();
            setResumes(data);
            setIsLoaded(true);
        } catch (err) {
            console.error("Error fetching resumes:", err);
            setIsLoaded(true);
        }
    };

    const handleCreateNew = async () => {
        if (!currentUser?.id) return;
        try {
            const response = await fetch('/api/resumes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: currentUser.id,
                    title: 'Untitled Resume',
                    content: {}
                })
            });
            const newResume = await response.json();
            navigate(`/editor/${newResume.id}`);
        } catch (err) {
            console.error("Error creating resume:", err);
        }
    };

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this resume?')) return;
        try {
            await fetch(`/api/resumes/${id}`, { method: 'DELETE' });
            fetchResumes();
        } catch (err) {
            console.error("Error deleting resume:", err);
        }
    };

    const filteredResumes = useMemo(() => {
        return resumes.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [resumes, searchQuery]);

    return (
        <div style={{ padding: '2.5rem', flex: 1, overflowY: 'auto', background: 'transparent' }}>
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem' }}
            >
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <div style={{ padding: '6px', background: 'var(--color-primary)', borderRadius: '10px', color: 'white' }}>
                            <Sparkles size={20} />
                        </div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-primary)', letterSpacing: '0.05em' }}>AI POWERED</span>
                    </div>
                    <h1 style={{ fontSize: '2.75rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>My Documents</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.75rem' }}>Your professional future, organized and architected by AI.</p>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                        <input
                            type="text"
                            placeholder="Search documents..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                padding: '0.75rem 1rem 0.75rem 2.5rem',
                                border: '1px solid var(--border-color)',
                                borderRadius: '12px',
                                background: 'white',
                                width: '300px',
                                outline: 'none',
                                transition: 'all 0.2s',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = 'var(--color-primary)';
                                e.target.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.1)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = 'var(--border-color)';
                                e.target.style.boxShadow = 'var(--shadow-sm)';
                            }}
                        />
                    </div>
                    <button className="btn" onClick={handleCreateNew} style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>
                        <Plus size={20} />
                        New Document
                    </button>
                </div>
            </motion.header>

            {!isLoaded ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
                    <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--border-color)', borderTopColor: 'var(--color-primary)', borderRadius: '50%' }} />
                </div>
            ) : filteredResumes.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        padding: '6rem 2rem',
                        textAlign: 'center',
                        background: 'rgba(255, 255, 255, 0.4)',
                        borderRadius: '30px',
                        border: '2px dashed var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                    }}
                >
                    <div style={{ width: '80px', height: '80px', background: 'white', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', marginBottom: '1.5rem' }}>
                        <AlertCircle size={40} color="var(--text-muted)" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{searchQuery ? 'No results found' : 'Ready to build your career?'}</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{searchQuery ? `We couldn't find anything matching "${searchQuery}"` : 'Create your first professional resume with AI assistance.'}</p>
                    <button className="btn" onClick={handleCreateNew}>
                        <Plus size={20} />
                        Get Started
                    </button>
                </motion.div>
            ) : (
                <motion.div
                    layout
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2.5rem' }}
                >
                    <AnimatePresence>
                        {filteredResumes.map((resume: Resume, index) => (
                            <motion.div
                                layout
                                key={resume.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                onClick={() => navigate(`/editor/${resume.id}`)}
                                className="resume-card"
                                style={{
                                    background: 'white',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
                                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                                }}
                            >
                                <div style={{
                                    aspectRatio: '1 / 1.414',
                                    background: '#f1f5f9',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                    position: 'relative'
                                }}>
                                    {resume.thumbnail ? (
                                        <img src={resume.thumbnail} alt={resume.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
                                            <FileText size={64} strokeWidth={1} />
                                            <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Preview Unavailable</span>
                                        </div>
                                    )}
                                    <div className="card-overlay" style={{
                                        position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15, 23, 42, 0.4), transparent)',
                                        opacity: 0, transition: 'opacity 0.3s'
                                    }} />
                                </div>

                                <div style={{ padding: '1.5rem', background: 'white' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <h3 style={{ fontSize: '1.125rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '85%' }}>
                                            {resume.title}
                                        </h3>
                                        <button
                                            onClick={(e) => handleDelete(resume.id, e)}
                                            style={{
                                                background: 'transparent', border: 'none', padding: '6px',
                                                cursor: 'pointer', color: 'var(--text-muted)', borderRadius: '8px',
                                                transition: 'all 0.2s'
                                            }}
                                            className="delete-btn-premium"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.75rem' }}>
                                        <Clock size={14} />
                                        <span>Modified {new Date(resume.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                </div>

                                <style>{`
                                    .resume-card:hover {
                                        transform: translateY(-10px) scale(1.02);
                                        border-color: var(--color-primary);
                                        box-shadow: var(--shadow-premium);
                                    }
                                    .resume-card:hover .card-overlay {
                                        opacity: 1;
                                    }
                                    .delete-btn-premium:hover {
                                        background: #fff1f2;
                                        color: #f43f5e;
                                        transform: scale(1.1);
                                    }
                                `}</style>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
};
