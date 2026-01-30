import { useEffect, useRef } from 'react';
import { Canvas, Rect, IText, FabricImage } from 'fabric';
import { useParams } from 'react-router-dom';
import { useEditorStore } from './EditorStore';
import { Save, ZoomIn, ZoomOut, Trash2, Undo2, Redo2, Download, Sparkles, CloudCheck, CloudOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { EditorToolbar } from './EditorToolbar';
import { AIAssistant } from './AIAssistant';
import { PropertyPanel } from './PropertyPanel';
import { jsPDF } from 'jspdf';
import { type Canvas as FabricCanvas, Circle, Triangle } from 'fabric';
import { v4 as uuidv4 } from 'uuid';
import { AnimatePresence } from 'framer-motion';

const A4_WIDTH = 794; // px at 96 DPI
const A4_HEIGHT = 1123;

export const CanvasStage = () => {
    const { id } = useParams<{ id: string }>();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fabricRef = useRef<FabricCanvas | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const {
        activeElementId,
        zoom,
        setZoom,
        setActiveElement,
        pushToHistory,
        undo,
        redo,
        historyStack,
        historyPointer,
        isAiSidebarOpen,
        setAiSidebarOpen
    } = useEditorStore();

    const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
    const [lastSaved, setLastSaved] = useState<Date>(new Date());

    // Initialize Canvas
    useEffect(() => {
        if (!canvasRef.current || fabricRef.current) return;

        const canvas = new Canvas(canvasRef.current, {
            height: A4_HEIGHT,
            width: A4_WIDTH,
            backgroundColor: '#ffffff',
            selection: true,
            preserveObjectStacking: true
        });

        fabricRef.current = canvas;

        // Selection Events
        canvas.on('selection:created', (e) => updateSelection(e));
        canvas.on('selection:updated', (e) => updateSelection(e));
        canvas.on('selection:cleared', () => setActiveElement(null, null));

        // Object Modification Events for History
        canvas.on('object:modified', () => {
            saveHistory(canvas);
            const active = canvas.getActiveObject();
            if (active) updateSelection({ selected: [active] });
        });

        canvas.on('object:scaling', (e) => updateSelection(e));
        canvas.on('object:rotating', (e) => updateSelection(e));
        canvas.on('object:moving', (e) => updateSelection(e));
        canvas.on('object:added', () => saveHistory(canvas));

        // Load existing data if available
        if (id) {
            loadResume(id, canvas);
        }

        return () => {
            canvas.dispose();
            fabricRef.current = null;
        };
    }, [id]);

    // Handle History Updates
    const isRestoringHistory = useRef(false);

    useEffect(() => {
        // When historyPointer changes in store, restore that state to canvas
        if (historyPointer >= 0 && historyPointer < historyStack.length && fabricRef.current) {
            const state = historyStack[historyPointer];
            // Prevent infinite loop if we are just restoring
            isRestoringHistory.current = true;
            fabricRef.current.loadFromJSON(state).then(() => {
                fabricRef.current?.renderAll();
                isRestoringHistory.current = false;
            });
        }
    }, [historyPointer]); // Be careful not to depend on historyStack causing loops

    const saveHistory = (canvas: Canvas) => {
        if (isRestoringHistory.current) return;

        // Push state to store
        // Debouncing might be needed for heavy usage, keeping it simple for now
        const json = canvas.toJSON();
        pushToHistory(json);
    };

    const updateSelection = (e: any) => {
        const active = e.selected?.[0] || fabricRef.current?.getActiveObject();
        if (active) {
            const props: any = {
                fill: active.fill,
                opacity: active.opacity,
            };

            if (active.type === 'i-text' || active.type === 'text') {
                const textObj = active as any;
                props.fontSize = textObj.fontSize;
                props.fontFamily = textObj.fontFamily;
                props.fontWeight = textObj.fontWeight;
                props.textAlign = textObj.textAlign;
                props.lineHeight = textObj.lineHeight;
                props.charSpacing = textObj.charSpacing;
                props.underline = textObj.underline;
                props.fontStyle = textObj.fontStyle;
            }

            setActiveElement(active.id || 'temp-id', active.type || 'unknown', props);
        } else {
            setActiveElement(null, null);
        }
    };

    // Auto-save logic
    useEffect(() => {
        const timer = setTimeout(() => {
            if (historyPointer >= 0 && historyStack.length > 0) {
                saveResume();
            }
        }, 1500); // Debounce saves by 1.5s

        return () => clearTimeout(timer);
    }, [historyPointer]);

    const loadResume = async (resumeId: string, canvas: FabricCanvas) => {
        try {
            const response = await fetch(`/api/resumes/${resumeId}`);
            const resume = await response.json();

            if (resume && resume.content && Object.keys(resume.content).length > 0) {
                await canvas.loadFromJSON(resume.content);
                // Initialize history with initial state
                pushToHistory(resume.content);
            } else {
                // Empty initial history
                pushToHistory(canvas.toJSON());
            }
            // Force render
            canvas.renderAll();
        } catch (err) {
            console.error("Failed to load resume", err);
        }
    };

    const saveResume = async () => {
        if (!fabricRef.current || !id) return;
        setSaveStatus('saving');
        const json = fabricRef.current.toJSON();

        // Generate thumbnail
        const dataUrl = fabricRef.current.toDataURL({ format: 'jpeg', quality: 0.5, multiplier: 0.2 });

        try {
            const response = await fetch(`/api/resumes/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: json,
                    thumbnail: dataUrl
                })
            });
            if (response.ok) {
                setSaveStatus('saved');
                setLastSaved(new Date());
            } else {
                setSaveStatus('error');
            }
        } catch (err) {
            console.error("Failed to save resume", err);
            setSaveStatus('error');
        }
    };

    const downloadPDF = () => {
        if (!fabricRef.current) return;

        // Hide selection before export
        fabricRef.current.discardActiveObject();
        fabricRef.current.renderAll();

        const dataUrl = fabricRef.current.toDataURL({ format: 'png', multiplier: 2 });
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [A4_WIDTH, A4_HEIGHT]
        });

        pdf.addImage(dataUrl, 'PNG', 0, 0, A4_WIDTH, A4_HEIGHT);
        pdf.save('resume.pdf');
    };

    // Zoom Handling
    const handleZoom = (delta: number) => {
        const newZoom = Math.min(Math.max(zoom + delta, 0.5), 3);
        setZoom(newZoom);
    };

    // Add Elements
    const addText = () => {
        if (!fabricRef.current) return;
        const text = new IText('New Text', {
            left: 100,
            top: 100,
            fontFamily: 'Inter',
            fontSize: 16,
        });
        fabricRef.current.add(text);
        fabricRef.current.setActiveObject(text);
        saveHistory(fabricRef.current);
    };

    const addShape = (type: 'rect' | 'circle' | 'triangle') => {
        if (!fabricRef.current) return;
        let shape;
        const common = {
            left: 150,
            top: 150,
            fill: '#6366f1',
            id: uuidv4()
        };

        if (type === 'rect') {
            shape = new Rect({ ...common, width: 100, height: 100 });
        } else if (type === 'circle') {
            shape = new Circle({ ...common, radius: 50 });
        } else {
            shape = new Triangle({ ...common, width: 100, height: 100 });
        }

        fabricRef.current.add(shape);
        fabricRef.current.setActiveObject(shape);
        saveHistory(fabricRef.current);
    };

    const addLine = () => {
        if (!fabricRef.current) return;
        const rect = new Rect({
            left: 50,
            top: 200,
            width: 694, // Almost full width
            height: 2,
            fill: '#000000'
        });
        fabricRef.current.add(rect);
        saveHistory(fabricRef.current);
    };

    const addImage = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e: any) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (f: any) => {
                const data = f.target.result;
                FabricImage.fromURL(data).then((img) => {
                    img.scaleToWidth(200);
                    fabricRef.current?.add(img);
                    fabricRef.current?.setActiveObject(img);
                    saveHistory(fabricRef.current!);
                });
            };
            reader.readAsDataURL(file);
        };
        input.click();
    };

    const handleDelete = () => {
        if (!fabricRef.current) return;
        const active = fabricRef.current.getActiveObjects();
        if (active.length) {
            fabricRef.current.remove(...active);
            fabricRef.current.discardActiveObject();
            fabricRef.current.requestRenderAll();
            saveHistory(fabricRef.current);
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Top Bar Events */}
            <div style={{
                height: '50px',
                borderBottom: '1px solid var(--border-color)',
                background: 'var(--bg-paper)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 1rem',
                justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button className="btn" onClick={saveResume} title="Save (Ctrl+S)">
                        <Save size={18} /> <span style={{ marginLeft: '0.5rem' }}>Save</span>
                    </button>
                    <button className="btn" style={{ background: 'var(--text-primary)' }} onClick={downloadPDF}>
                        <Download size={18} /> <span style={{ marginLeft: '0.5rem' }}>Download PDF</span>
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '1rem', borderLeft: '1px solid var(--border-color)', height: '100%' }}>
                        {saveStatus === 'saving' && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
                                <Loader2 size={16} className="animate-spin" />
                                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Syncing...</span>
                            </div>
                        )}
                        {saveStatus === 'saved' && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-success)' }}>
                                <CloudCheck size={16} />
                                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Saved to SQLite</span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{lastSaved.toLocaleTimeString()}</span>
                            </div>
                        )}
                        {saveStatus === 'error' && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-danger)' }}>
                                <CloudOff size={16} />
                                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Sync Error</span>
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                        className="btn"
                        style={{
                            background: isAiSidebarOpen ? 'var(--color-primary)' : 'transparent',
                            color: isAiSidebarOpen ? 'white' : 'var(--text-primary)',
                            marginRight: '1rem',
                            border: '1px solid var(--border-color)'
                        }}
                        onClick={() => setAiSidebarOpen(!isAiSidebarOpen)}
                    >
                        <Sparkles size={18} />
                        <span style={{ marginLeft: '0.5rem' }}>AI Assistant</span>
                    </button>

                    <div style={{ width: '1px', background: 'var(--border-color)', margin: '0 0.5rem' }} />

                    <button className="btn" style={{ background: 'transparent', color: 'var(--text-primary)' }} onClick={() => undo()} disabled={historyPointer <= 0}>
                        <Undo2 size={18} style={{ opacity: historyPointer <= 0 ? 0.3 : 1 }} />
                    </button>
                    <button className="btn" style={{ background: 'transparent', color: 'var(--text-primary)' }} onClick={() => redo()} disabled={historyPointer >= historyStack.length - 1}>
                        <Redo2 size={18} style={{ opacity: historyPointer >= historyStack.length - 1 ? 0.3 : 1 }} />
                    </button>

                    <div style={{ width: '1px', background: 'var(--border-color)', margin: '0 0.5rem' }} />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button className="btn" style={{ background: 'transparent', color: 'var(--text-primary)' }} onClick={() => handleZoom(-0.1)}>
                            <ZoomOut size={18} />
                        </button>
                        <span style={{ fontSize: '0.875rem', minWidth: '3ch', textAlign: 'center' }}>{Math.round(zoom * 100)}%</span>
                        <button className="btn" style={{ background: 'transparent', color: 'var(--text-primary)' }} onClick={() => handleZoom(0.1)}>
                            <ZoomIn size={18} />
                        </button>
                    </div>

                    <div style={{ width: '1px', background: 'var(--border-color)', margin: '0 0.5rem' }} />

                    {activeElementId && (
                        <button className="btn" style={{ background: 'var(--color-danger)', color: 'white' }} onClick={handleDelete}>
                            <Trash2 size={18} />
                        </button>
                    )}
                </div>
            </div>

            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                <EditorToolbar
                    onAddText={addText}
                    onAddShape={addShape}
                    onAddImage={addImage}
                    onAddLine={addLine}
                />

                {/* Canvas Area */}
                <div
                    ref={containerRef}
                    style={{
                        flex: 1,
                        background: '#e5e7eb',
                        overflow: 'auto',
                        display: 'flex',
                        justifyContent: 'center',
                        padding: '3rem',
                        position: 'relative'
                    }}
                >
                    <div
                        style={{
                            transform: `scale(${zoom})`,
                            transformOrigin: 'top center',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                            transition: 'transform 0.1s ease-out'
                        }}
                    >
                        <canvas ref={canvasRef} />
                    </div>
                </div>

                {/* Property Panel Sidebar */}
                <AnimatePresence>
                    {activeElementId && <PropertyPanel fabricRef={fabricRef} />}
                </AnimatePresence>

                <AIAssistant fabricRef={fabricRef} />
            </div>
        </div>
    );
};
