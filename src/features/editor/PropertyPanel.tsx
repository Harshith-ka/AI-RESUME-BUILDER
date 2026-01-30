import { useEditorStore } from './EditorStore';
import {
    Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight,
    Type, Palette, Layers, MoveUp, MoveDown
} from 'lucide-react';
import { motion } from 'framer-motion';

export const PropertyPanel = ({ fabricRef }: { fabricRef: any }) => {
    const {
        activeElementId,
        activeElementType,
        activeObjectProps,
        setActiveObjectProps,
        pushToHistory
    } = useEditorStore();

    if (!activeElementId) return null;

    const updateProperty = (key: string, value: any) => {
        const canvas = fabricRef.current;
        if (!canvas) return;

        const active = canvas.getActiveObject();
        if (active) {
            active.set(key, value);
            canvas.renderAll();
            setActiveObjectProps({ [key]: value });

            // Only push to history on final change or debounced
            // For now simple push
            pushToHistory(canvas.toJSON());
        }
    };

    const isText = activeElementType === 'i-text' || activeElementType === 'text';

    return (
        <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            style={{
                width: '280px',
                background: 'white',
                borderLeft: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                overflowY: 'auto',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.02)',
                zIndex: 50
            }}
        >
            {/* Header */}
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2 style={{ fontSize: '0.9rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Properties</h2>
                <span style={{ fontSize: '0.7rem', background: 'var(--bg-secondary)', padding: '4px 8px', borderRadius: '6px', color: 'var(--color-primary)', fontWeight: 700 }}>
                    {activeElementType?.toUpperCase()}
                </span>
            </div>

            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Typography Section */}
                {isText && (
                    <PropertySection title="Typography" icon={<Type size={16} />}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <select
                                value={activeObjectProps.fontFamily}
                                onChange={(e) => updateProperty('fontFamily', e.target.value)}
                                className="property-select"
                            >
                                <option value="Inter">Inter</option>
                                <option value="Outfit">Outfit</option>
                                <option value="Roboto">Roboto</option>
                                <option value="Serif">Serif</option>
                                <option value="Monospace">Monospace</option>
                            </select>

                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <input
                                    type="number"
                                    value={activeObjectProps.fontSize}
                                    onChange={(e) => updateProperty('fontSize', parseInt(e.target.value))}
                                    className="property-input"
                                    style={{ width: '60px' }}
                                />
                                <div style={{ flex: 1, display: 'flex', background: 'var(--bg-secondary)', borderRadius: '10px', padding: '4px', gap: '2px' }}>
                                    <PropertyToggle
                                        active={activeObjectProps.fontWeight === 'bold'}
                                        onClick={() => updateProperty('fontWeight', activeObjectProps.fontWeight === 'bold' ? 'normal' : 'bold')}
                                        icon={<Bold size={14} />}
                                    />
                                    <PropertyToggle
                                        active={activeObjectProps.fontStyle === 'italic'}
                                        onClick={() => updateProperty('fontStyle', activeObjectProps.fontStyle === 'italic' ? 'normal' : 'italic')}
                                        icon={<Italic size={14} />}
                                    />
                                    <PropertyToggle
                                        active={activeObjectProps.underline}
                                        onClick={() => updateProperty('underline', !activeObjectProps.underline)}
                                        icon={<Underline size={14} />}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', background: 'var(--bg-secondary)', borderRadius: '10px', padding: '4px', gap: '2px' }}>
                                <PropertyToggle
                                    active={activeObjectProps.textAlign === 'left'}
                                    onClick={() => updateProperty('textAlign', 'left')}
                                    icon={<AlignLeft size={14} />}
                                    style={{ flex: 1 }}
                                />
                                <PropertyToggle
                                    active={activeObjectProps.textAlign === 'center'}
                                    onClick={() => updateProperty('textAlign', 'center')}
                                    icon={<AlignCenter size={14} />}
                                    style={{ flex: 1 }}
                                />
                                <PropertyToggle
                                    active={activeObjectProps.textAlign === 'right'}
                                    onClick={() => updateProperty('textAlign', 'right')}
                                    icon={<AlignRight size={14} />}
                                    style={{ flex: 1 }}
                                />
                            </div>
                        </div>
                    </PropertySection>
                )}

                {/* Fill & StrokeSection */}
                <PropertySection title="Appearance" icon={<Palette size={16} />}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fill Color</span>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                <input
                                    type="color"
                                    value={typeof activeObjectProps.fill === 'string' ? activeObjectProps.fill : '#000000'}
                                    onChange={(e) => updateProperty('fill', e.target.value)}
                                    style={{ border: 'none', width: '28px', height: '28px', padding: 0, borderRadius: '6px', cursor: 'pointer', background: 'none' }}
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Opacity</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{Math.round((activeObjectProps.opacity || 1) * 100)}%</span>
                            </div>
                            <input
                                type="range"
                                min="0" max="1" step="0.01"
                                value={activeObjectProps.opacity || 1}
                                onChange={(e) => updateProperty('opacity', parseFloat(e.target.value))}
                                style={{ accentColor: 'var(--color-primary)' }}
                            />
                        </div>
                    </div>
                </PropertySection>

                {/* Layering Section */}
                <PropertySection title="Arrangement" icon={<Layers size={16} />}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            className="btn-secondary"
                            style={{ flex: 1, fontSize: '0.75rem', gap: '6px', borderRadius: '12px' }}
                            onClick={() => {
                                const active = fabricRef.current?.getActiveObject();
                                if (active) {
                                    active.bringToFront();
                                    fabricRef.current?.renderAll();
                                    pushToHistory(fabricRef.current?.toJSON());
                                }
                            }}
                        >
                            <MoveUp size={14} /> To Front
                        </button>
                        <button
                            className="btn-secondary"
                            style={{ flex: 1, fontSize: '0.75rem', gap: '6px', borderRadius: '12px' }}
                            onClick={() => {
                                const active = fabricRef.current?.getActiveObject();
                                if (active) {
                                    active.sendToBack();
                                    fabricRef.current?.renderAll();
                                    pushToHistory(fabricRef.current?.toJSON());
                                }
                            }}
                        >
                            <MoveDown size={14} /> To Back
                        </button>
                    </div>
                </PropertySection>
            </div>

            <style>{`
                .property-select {
                    width: 100%;
                    padding: 8px 12px;
                    border-radius: 12px;
                    border: 1px solid var(--border-color);
                    background: var(--bg-secondary);
                    font-size: 0.85rem;
                    font-weight: 500;
                    cursor: pointer;
                    outline: none;
                }
                .property-select:focus {
                    border-color: var(--color-primary);
                }
                .property-input {
                    padding: 8px;
                    border-radius: 10px;
                    border: 1px solid var(--border-color);
                    background: var(--bg-secondary);
                    font-size: 0.85rem;
                    font-weight: 700;
                    text-align: center;
                }
            `}</style>
        </motion.div>
    );
};

const PropertySection = ({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.6 }}>
            {icon}
            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</span>
        </div>
        {children}
    </div>
);

const PropertyToggle = ({ active, onClick, icon, style }: { active: any, onClick: () => void, icon: React.ReactNode, style?: any }) => (
    <button
        onClick={onClick}
        style={{
            padding: '6px',
            border: 'none',
            background: active ? 'white' : 'transparent',
            borderRadius: '6px',
            cursor: 'pointer',
            color: active ? 'var(--color-primary)' : 'var(--text-muted)',
            boxShadow: active ? '0 4px 10px rgba(0,0,0,0.05)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            ...style
        }}
    >
        {icon}
    </button>
);
