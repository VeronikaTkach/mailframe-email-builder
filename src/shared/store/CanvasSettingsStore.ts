import { create } from 'zustand';
import { createStoreContext } from '../store/createCanvasSettingsStore';

export type Padding = { top: number; right: number; bottom: number; left: number };

export interface CanvasSettingsState {
  background: string;
  setBackground: (v: string) => void;

  hasBgImage: boolean;
  setHasBgImage: (v: boolean) => void;

  bgImage: File | null;
  setBgImage: (v: File | null) => void;

  emailWidth: number;
  setEmailWidth: (v: number) => void;

  padding: Padding;
  setPadding: (v: Padding) => void;

  underlineLinks: boolean;
  setUnderlineLinks: (v: boolean) => void;

  linkColor: string;
  setLinkColor: (v: string) => void;
}

// Zustand store factory
export const createCanvasSettingsStore = () =>
  create<CanvasSettingsState>((set) => ({
    background: '#FFFFFF',
    setBackground: (background) => set({ background }),

    hasBgImage: false,
    setHasBgImage: (hasBgImage) => set({ hasBgImage }),

    bgImage: null,
    setBgImage: (bgImage) => set({ bgImage }),

    emailWidth: 730,
    setEmailWidth: (emailWidth) => set({ emailWidth }),

    padding: { top: 0, right: 0, bottom: 0, left: 0 },
    setPadding: (padding) => set({ padding }),

    underlineLinks: true,
    setUnderlineLinks: (underlineLinks) => set({ underlineLinks }),

    linkColor: '#33363C',
    setLinkColor: (linkColor) => set({ linkColor }),
  }));

// Теперь используем createStoreContext (твоя утилита)
export const { Provider: CanvasSettingsProvider, useStore: useCanvasSettings } =
  createStoreContext(createCanvasSettingsStore);
