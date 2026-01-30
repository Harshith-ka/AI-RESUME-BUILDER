import { useNavigate } from 'react-router-dom';
import { templates } from '../../data/templates';
import { useAuthStore } from '../auth/AuthStore';
import { Sparkles, ArrowRight, Layout, Star, Clock, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const TemplateGallery = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuthStore();

    const handleSelectTemplate = async (template: any) => {
        if (!currentUser?.id) return;

        try {
            const response = await fetch('/api/resumes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: currentUser.id,
                    title: `${template.name} - Untitled`,
                    content: template.content
                })
            });
            const newResume = await response.json();
            navigate(`/editor/${newResume.id}`);
        } catch (err) {
            console.error("Error creating resume from template:", err);
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div style={{ padding: '3rem', flex: 1, overflowY: 'auto', background: 'transparent' }}>
            <motion.header
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ marginBottom: '4rem' }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ padding: '8px', background: 'var(--color-primary)', borderRadius: '12px', color: 'white' }}>
                        <Layout size={24} />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Design Library</span>
                </div>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.05em', marginBottom: '1rem', lineHeight: 1 }}>
                    Pick your <span style={{ background: 'linear-gradient(to right, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Blueprint</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', lineHeight: 1.6 }}>
                    Engineered for high-impact results. Every template is optimized for ATS readability and professional excellence.
                </p>
            </motion.header>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}
            >
                {templates.map((template) => (
                    <motion.div
                        key={template.id}
                        variants={item}
                        whileHover={{ y: -12 }}
                        onClick={() => handleSelectTemplate(template)}
                        className="template-card-premium"
                        style={{
                            cursor: 'pointer',
                            borderRadius: '30px',
                            background: 'white',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden',
                            position: 'relative',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
                            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                    >
                        {/* Thumbnail Container */}
                        <div style={{ aspectRatio: '1 / 1.4', overflow: 'hidden', position: 'relative', background: '#f8fafc' }}>
                            <img
                                src={template.thumbnail}
                                alt={template.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                                className="template-img"
                            />

                            {/* Hover Overlay */}
                            <div className="template-overlay" style={{
                                position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(99, 102, 241, 0.9), rgba(139, 92, 246, 0.4))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'all 0.4s ease',
                                backdropFilter: 'blur(4px)'
                            }}>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn"
                                    style={{ background: 'white', color: 'var(--color-primary)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', padding: '1rem 2rem', borderRadius: '16px' }}
                                >
                                    Select Design <ArrowRight size={20} style={{ marginLeft: '0.75rem' }} />
                                </motion.button>
                            </div>

                            {/* Badges */}
                            <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                                <div style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 800, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '4px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                                    <Star size={12} fill="var(--color-primary)" /> POPULAR
                                </div>
                            </div>

                            <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                                <div className="heart-btn" style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', transition: 'all 0.2s' }}>
                                    <Heart size={18} />
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div style={{ padding: '1.75rem', background: 'white', position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{template.name}</h3>
                                <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                    <Clock size={14} /> 2 min build
                                </div>
                                <div style={{ width: '4px', height: '4px', background: '#e2e8f0', borderRadius: '50%' }} />
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 700 }}>ATS Compliant</span>
                            </div>
                        </div>

                        <style>{`
                            .template-card-premium:hover {
                                border-color: var(--color-primary);
                                boxShadow: var(--shadow-premium);
                            }
                            .template-card-premium:hover .template-img {
                                transform: scale(1.1) rotate(1deg);
                            }
                            .template-card-premium:hover .template-overlay {
                                opacity: 1;
                            }
                            .heart-btn:hover {
                                color: #f43f5e;
                                background: white;
                                transform: scale(1.1);
                            }
                        `}</style>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};
