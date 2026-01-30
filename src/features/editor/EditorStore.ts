import { create } from 'zustand';

interface ObjectProperties {
    fill?: string;
    opacity?: number;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: string | number;
    textAlign?: string;
    lineHeight?: number;
    charSpacing?: number;
    underline?: boolean;
    fontStyle?: string;
}

interface EditorState {
    activeElementId: string | null;
    activeElementType: string | null;
    activeObjectProps: ObjectProperties;
    zoom: number;
    // History
    historyStack: any[]; // Stores JSON state of canvas
    historyPointer: number;
    pushToHistory: (state: any) => void;
    undo: () => void;
    redo: () => void;

    setActiveElement: (id: string | null, type: string | null, props?: ObjectProperties) => void;
    setActiveObjectProps: (props: Partial<ObjectProperties>) => void;
    setZoom: (zoom: number) => void;

    // AI Features
    isAiSidebarOpen: boolean;
    isAiProcessing: boolean;
    setAiSidebarOpen: (isOpen: boolean) => void;
    setAiProcessing: (isProcessing: boolean) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
    activeElementId: null,
    activeElementType: null,
    activeObjectProps: {},
    zoom: 1,
    // History State
    historyStack: [],
    historyPointer: -1,

    // AI State
    isAiSidebarOpen: false,
    isAiProcessing: false,

    setActiveElement: (id, type, props = {}) => set({
        activeElementId: id,
        activeElementType: type,
        activeObjectProps: props
    }),

    setActiveObjectProps: (props) => set((state) => ({
        activeObjectProps: { ...state.activeObjectProps, ...props }
    })),

    setZoom: (zoom) => set({ zoom }),
    setAiSidebarOpen: (isOpen) => set({ isAiSidebarOpen: isOpen }),
    setAiProcessing: (isProcessing) => set({ isAiProcessing: isProcessing }),

    pushToHistory: (state: any) => set((prev) => {
        const newStack = prev.historyStack.slice(0, prev.historyPointer + 1);
        newStack.push(state);
        return {
            historyStack: newStack,
            historyPointer: newStack.length - 1
        };
    }),
    undo: () => set((prev) => {
        if (prev.historyPointer > 0) {
            return { historyPointer: prev.historyPointer - 1 };
        }
        return {};
    }),
    redo: () => set((prev) => {
        if (prev.historyPointer < prev.historyStack.length - 1) {
            return { historyPointer: prev.historyPointer + 1 };
        }
        return {};
    })
}));
