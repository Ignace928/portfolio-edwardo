import { create } from "zustand";

interface LightboxState {
  isOpen: boolean;
  title: string;
  images: string[];
  currentIndex: number;
  openLightbox: (title: string, images: string[], initialIndex?: number) => void;
  closeLightbox: () => void;
  nextImage: () => void;
  prevImage: () => void;
  setIndex: (index: number) => void;
}

export const useLightboxStore = create<LightboxState>((set, get) => ({
  isOpen: false,
  title: "",
  images: [],
  currentIndex: 0,

  openLightbox: (title, images, initialIndex = 0) =>
    set({
      isOpen: true,
      title,
      images,
      currentIndex: initialIndex,
    }),

  closeLightbox: () => set({ isOpen: false }),

  nextImage: () => {
    const { currentIndex, images } = get();
    if (images.length === 0) return;
    set({ currentIndex: (currentIndex + 1) % images.length });
  },

  prevImage: () => {
    const { currentIndex, images } = get();
    if (images.length === 0) return;
    set({ currentIndex: (currentIndex - 1 + images.length) % images.length });
  },

  setIndex: (index) => set({ currentIndex: index }),
}));
