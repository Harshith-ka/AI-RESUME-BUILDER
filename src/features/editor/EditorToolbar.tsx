import { Type, Square, Circle, Triangle, Image as ImageIcon, Minus, MousePointer2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ToolbarProps {
    onAddText: () => void;
    onAddShape: (type: 'rect' | 'circle' | 'triangle') => void;
    onAddImage: () => void;
    onAddLine: () => void;
}

export const EditorToolbar = ({ onAddText, onAddShape, onAddImage, onAddLine }: ToolbarProps) => {
    return (
        <div style={{
            width: '72px',
            background: 'white',
            borderRight: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '1.5rem 0',
            gap: '1.25rem',
            zIndex: 50,
            boxShadow: '4px 0 15px rgba(0,0,0,0.02)'
        }}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <ToolButton icon={<MousePointer2 size={20} />} label="Select" onClick={() => { }} active />
            </motion.div>

            <div style={{ width: '32px', height: '1px', background: 'var(--border-color)', margin: '0.5rem 0' }} />

            <ToolButton icon={<Type size={20} />} label="Text" onClick={onAddText} />
            <ToolButton icon={<Square size={20} />} label="Rect" onClick={() => onAddShape('rect')} />
            <ToolButton icon={<Circle size={20} />} label="Circle" onClick={() => onAddShape('circle')} />
            <ToolButton icon={<Triangle size={20} />} label="Triangle" onClick={() => onAddShape('triangle')} />
            <ToolButton icon={<Minus size={20} />} label="Line" onClick={onAddLine} />

            <div style={{ flex: 1 }} />

            <ToolButton icon={<ImageIcon size={20} />} label="Upload" onClick={onAddImage} />
        </div>
    );
};

const ToolButton = ({ icon, label, onClick, active }: { icon: React.ReactNode, label: string, onClick: () => void, active?: boolean }) => (
    <button
        onClick={onClick}
        className="tool-btn"
        style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: active ? 'var(--bg-secondary)' : 'none',
            border: 'none',
            cursor: 'pointer',
            color: active ? 'var(--color-primary)' : 'var(--text-secondary)',
            gap: '6px',
            padding: '10px',
            borderRadius: '12px',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            width: '56px',
            position: 'relative'
        }}
    >
        {icon}
        <span style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>{label}</span>
        {active && (
            <motion.div
                layoutId="active-pill"
                style={{ position: 'absolute', left: 0, width: '3px', height: '20px', background: 'var(--color-primary)', borderRadius: '0 4px 4px 0' }}
            />
        )}
        <style>{`
            .tool-btn:hover {
                background: var(--bg-secondary);
                color: var(--color-primary);
                transform: translateY(-2px);
            }
        `}</style>
    </button>
);
