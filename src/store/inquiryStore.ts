import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface InquiryItem {
  productId: string;
  productName: string;
  model?: string | null;
  image?: string;
  quantity: number;
  note?: string;
}

interface InquiryStore {
  items: InquiryItem[];
  isOpen: boolean;
  addItem: (item: Omit<InquiryItem, "quantity">) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateNote: (productId: string, note: string) => void;
  clearItems: () => void;
  toggleOpen: () => void;
  setOpen: (open: boolean) => void;
  hasItem: (productId: string) => boolean;
}

export const useInquiryStore = create<InquiryStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) => {
        const existing = get().items.find((i) => i.productId === item.productId);
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.productId === item.productId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { ...item, quantity: 1 }],
          }));
        }
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity: Math.max(1, quantity) } : i
          ),
        })),

      updateNote: (productId, note) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, note } : i
          ),
        })),

      clearItems: () => set({ items: [] }),

      toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),
      setOpen: (open) => set({ isOpen: open }),

      hasItem: (productId) => get().items.some((i) => i.productId === productId),
    }),
    { name: "batum-inquiry-cart" }
  )
);
