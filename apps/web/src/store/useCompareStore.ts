import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CompareProduct {
  id: string;
  title: string;
  slug: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  fabric: string;
  fit: string;
  gsm?: string;
  origin: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
}

interface CompareState {
  items: CompareProduct[];
  isDrawerOpen: boolean;
  addItem: (item: CompareProduct) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: CompareProduct) => void;
  isInCompare: (id: string) => boolean;
  clearCompare: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,

      addItem: (item) => {
        const { items } = get();
        if (items.length >= 4) {
          alert("You can compare up to 4 products at a time.");
          return;
        }
        if (!items.some((i) => i.id === item.id)) {
          set({ items: [...items, item], isDrawerOpen: true });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      toggleItem: (item) => {
        const exists = get().items.some((i) => i.id === item.id);
        if (exists) {
          get().removeItem(item.id);
        } else {
          get().addItem(item);
        }
      },

      isInCompare: (id) => get().items.some((item) => item.id === id),
      clearCompare: () => set({ items: [] }),
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
    }),
    {
      name: "sassty_compare_storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
