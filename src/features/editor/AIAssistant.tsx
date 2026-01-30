import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Wand2, CheckCheck, Copy, RotateCcw, MessageSquare, Zap } from 'lucide-react';
import { useEditorStore } from './EditorStore';
import { type Canvas as FabricCanvas, IText } from 'fabric';
import { useState, useEffect } from 'react';

interface AIAssistantProps {
    fabricRef: React.MutableRefObject<FabricCanvas | null>;
}

export const AIAssistant = ({ fabricRef }: AIAssistantProps) => {
    const {
        isAiSidebarOpen,
        setAiSidebarOpen,
        isAiProcessing,
        setAiProcessing,
        activeElementId
    } = useEditorStore();

    const [aiResult, setAiResult] = useState<string | null>(null);
    const [displayedResult, setDisplayedResult] = useState('');

    // Typewriter effect
    useEffect(() => {
        if (aiResult) {
            setDisplayedResult('');
            let i = 0;
            const interval = setInterval(() => {
                setDisplayedResult(aiResult.slice(0, i + 1));
                i++;
                if (i >= aiResult.length) clearInterval(interval);
            }, 20);
            return () => clearInterval(interval);
        }
    }, [aiResult]);

    const handleAIOperation = async (type: 'rewrite' | 'grammar' | 'bullets') => {
        if (!fabricRef.current) return;
        const activeObject = fabricRef.current.getActiveObject();

        if (!activeObject || !(activeObject instanceof IText)) {
            alert('Please select a text element first.');
            return;
        }

        setAiProcessing(true);
        setAiResult(null);

        // Simulate AI Latency
        await new Promise(resolve => setTimeout(resolve, 1800));

        const currentText = activeObject.text;
        let result = '';

        if (type === 'rewrite') {
            result = `As a results-oriented professional, I successfully led the ${currentText} initiative, leveraging advanced methodologies to drive 25% efficiency gains and cross-functional alignment.`;
        } else if (type === 'grammar') {
            result = currentText.charAt(0).toUpperCase() + currentText.slice(1);
            if (!result.endsWith('.')) result += '.';
        } else if (type === 'bullets') {
            result = `• Quantified impact by delivering ${currentText} ahead of schedule.\n• Orchestrated high-performance teams to achieve ${currentText}.\n• Implemented strategic frameworks for ${currentText}.`;
        }

        setAiResult(result);
        setAiProcessing(false);
    };

    const applyResult = () => {
        if (!fabricRef.current || !aiResult) return;
        const activeObject = fabricRef.current.getActiveObject();
        if (activeObject && activeObject instanceof IText) {
            activeObject.set({ text: aiResult });
            fabricRef.current.renderAll();
            // Trigger history save in parent via some mechanism or just wait for auto-save
        }
    };

    return (
        <AnimatePresence>
            {isAiSidebarOpen && (
                <motion.div
                    initial={{ x: 400, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 400, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    style={{
                        width: '380px',
                        background: 'white',
                        borderLeft: '1px solid var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        zIndex: 100,
                        boxShadow: '-10px 0 30px rgba(0,0,0,0.05)'
                    }}
                >
                    {/* Premium Header */}
                    <div style={{
                        padding: '1.5rem',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(139, 92, 246, 0.05))',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'var(--color-primary)', opacity: 0.05, borderRadius: '50%', filter: 'blur(30px)' }} />
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
                            <div style={{
                                width: '42px', height: '42px',
                                background: 'var(--color-primary)',
                                borderRadius: '14px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white',
                                boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)'
                            }}>
                                <Zap size={22} fill="currentColor" />
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.125rem', fontWeight: 800, margin: 0 }}>AI Assistant</h2>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 700, letterSpacing: '0.05em' }}>PREMIUM GENERATIVE AI</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setAiSidebarOpen(false)}
                            className="btn-secondary"
                            style={{ padding: '6px', borderRadius: '10px' }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content Area */}
                    <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {!activeElementId ? (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    textAlign: 'center',
                                    color: 'var(--text-muted)',
                                    marginTop: '4rem',
                                    padding: '2rem'
                                }}
                            >
                                <div style={{ width: '64px', height: '64px', margin: '0 auto 1.5rem', background: 'var(--bg-secondary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MessageSquare size={32} strokeWidth={1.5} />
                                </div>
                                <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Select Text to Begin</h3>
                                <p style={{ fontSize: '0.875rem' }}>Select any text element on your resume to unlock AI-powered enhancements.</p>
                            </motion.div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                {/* Tools Section */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <h4 style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Suggested Actions</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                        <AIActionButton
                                            icon={<Wand2 size={16} />}
                                            label="Prof. Rewrite"
                                            onClick={() => handleAIOperation('rewrite')}
                                            disabled={isAiProcessing}
                                        />
                                        <AIActionButton
                                            icon={<CheckCheck size={16} />}
                                            label="Fix Grammar"
                                            onClick={() => handleAIOperation('grammar')}
                                            disabled={isAiProcessing}
                                        />
                                        <div style={{ gridColumn: 'span 2' }}>
                                            <AIActionButton
                                                icon={<Sparkles size={16} />}
                                                label="Generate Dynamic Bullet Points"
                                                onClick={() => handleAIOperation('bullets')}
                                                disabled={isAiProcessing}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Result Preview */}
                                {(isAiProcessing || aiResult) && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        style={{
                                            padding: '1.25rem',
                                            background: '#f8fafc',
                                            borderRadius: '16px',
                                            border: '1px solid var(--border-color)',
                                            position: 'relative',
                                            minHeight: '120px'
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
                                                <Zap size={14} fill="var(--color-primary)" /> AI SUGGESTION
                                            </span>
                                            {aiResult && !isAiProcessing && (
                                                <button onClick={() => setAiResult(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                                    <RotateCcw size={14} />
                                                </button>
                                            )}
                                        </div>

                                        {isAiProcessing ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                                <div className="skeleton" style={{ height: '14px', width: '100%', background: '#e2e8f0', borderRadius: '4px' }} />
                                                <div className="skeleton" style={{ height: '14px', width: '90%', background: '#e2e8f0', borderRadius: '4px' }} />
                                                <div className="skeleton" style={{ height: '14px', width: '60%', background: '#e2e8f0', borderRadius: '4px' }} />
                                            </div>
                                        ) : (
                                            <div style={{ fontSize: '0.9375rem', color: 'var(--text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                                                {displayedResult}
                                                <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ borderRight: '2px solid var(--color-primary)', marginLeft: '2px' }} />
                                            </div>
                                        )}

                                        {aiResult && !isAiProcessing && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}
                                            >
                                                <button className="btn" style={{ flex: 1 }} onClick={applyResult}>Apply Changes</button>
                                                <button className="btn-secondary" style={{ padding: '0.75rem' }} onClick={() => navigator.clipboard.writeText(aiResult)}>
                                                    <Copy size={18} />
                                                </button>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}
                            </div>
                        )}
                    </div>
                </motion.div>
            )}

            <style>{`
                .skeleton {
                    animation: pulse 1.5s infinite ease-in-out;
                }
                @keyframes pulse {
                    0% { opacity: 0.5; }
                    50% { opacity: 0.8; }
                    100% { opacity: 0.5; }
                }
            `}</style>
        </AnimatePresence>
    );
};

const AIActionButton = ({ icon, label, onClick, disabled }: { icon: any, label: string, onClick: () => void, disabled?: boolean }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="btn-secondary"
        style={{
            width: '100%',
            justifyContent: 'flex-start',
            gap: '0.75rem',
            fontSize: '0.8125rem',
            padding: '0.625rem 0.875rem',
            background: 'white',
            borderRadius: '12px',
            opacity: disabled ? 0.6 : 1,
            fontWeight: 700
        }}
    >
        <span style={{ color: 'var(--color-primary)' }}>{icon}</span>
        {label}
    </button>
);
