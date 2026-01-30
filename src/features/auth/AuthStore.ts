import { create } from 'zustand';

export interface UserProfile {
    id: number;
    name: string;
    isGuest: boolean;
    createdAt: number;
}

interface AuthState {
    currentUser: UserProfile | null;
    isLoading: boolean;
    loginGuest: () => Promise<void>;
    switchUser: (userId: number) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    currentUser: null,
    isLoading: true,

    loginGuest: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch('/api/users/guest');
            const guest = await response.json();
            if (guest) {
                set({
                    currentUser: {
                        id: guest.id,
                        name: guest.name,
                        isGuest: !!guest.is_guest,
                        createdAt: new Date(guest.created_at).getTime()
                    },
                    isLoading: false
                });
            }
        } catch (err) {
            console.error("Failed to login guest", err);
            set({ isLoading: false });
        }
    },

    switchUser: async (userId: number) => {
        // Implementation for switching users via API could go here
        console.log("Switch user not fully implemented with backend yet", userId);
    }
}));
