import { create } from 'zustand';
import { User, Platform, Caption, ContentIdea } from '@/types';

interface CreatorStore {
  // User
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: boolean;
  setAuthenticated: (value: boolean) => void;

  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;

  // Content
  captions: Caption[];
  addCaption: (caption: Caption) => void;
  removeCaption: (id: string) => void;

  ideas: ContentIdea[];
  addIdea: (idea: ContentIdea) => void;
  removeIdea: (id: string) => void;

  // Platform Selection
  selectedPlatforms: Platform[];
  togglePlatform: (platform: Platform) => void;

  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;

  // AI Model Selection
  selectedModel: string;
  setSelectedModel: (model: string) => void;
}

export const useCreatorStore = create<CreatorStore>((set) => ({
  // User
  user: null,
  setUser: (user) => set({ user }),
  isAuthenticated: false,
  setAuthenticated: (value) => set({ isAuthenticated: value }),

  // Theme
  theme: 'dark',
  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme);
    }
  },

  // Content
  captions: [],
  addCaption: (caption) => set((state) => ({ captions: [...state.captions, caption] })),
  removeCaption: (id) => set((state) => ({ captions: state.captions.filter((c) => c.id !== id) })),

  ideas: [],
  addIdea: (idea) => set((state) => ({ ideas: [...state.ideas, idea] })),
  removeIdea: (id) => set((state) => ({ ideas: state.ideas.filter((i) => i.id !== id) })),

  // Platform Selection
  selectedPlatforms: ['instagram'],
  togglePlatform: (platform) =>
    set((state) => ({
      selectedPlatforms: state.selectedPlatforms.includes(platform)
        ? state.selectedPlatforms.filter((p) => p !== platform)
        : [...state.selectedPlatforms, platform],
    })),

  // Sidebar
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  // AI Model
  selectedModel: 'claude-sonnet-4.5',
  setSelectedModel: (model) => set({ selectedModel: model }),
}));
