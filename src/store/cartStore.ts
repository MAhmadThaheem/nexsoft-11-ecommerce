import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

interface CartState {
  cartItems: CartItem[];
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartItems: [],
      isDrawerOpen: false,

      toggleDrawer: () => set({ isDrawerOpen: !get().isDrawerOpen }),

      addToCart: (item) => {
        const { cartItems } = get();
        const existingItem = cartItems.find((x) => x._id === item._id);
        
        if (existingItem) {
          set({
            cartItems: cartItems.map((x) =>
              x._id === item._id ? { ...x, qty: x.qty + 1 } : x
            ),
            isDrawerOpen: true,
          });
        } else {
          set({ 
            cartItems: [...cartItems, { ...item, qty: 1 }],
            isDrawerOpen: true,
          });
        }
      },

      removeFromCart: (id) => {
        set({
          cartItems: get().cartItems.filter((x) => x._id !== id),
        });
      },

      increaseQuantity: (id) => {
        set({
          cartItems: get().cartItems.map((x) =>
            x._id === id ? { ...x, qty: x.qty + 1 } : x
          ),
        });
      },

      decreaseQuantity: (id) => {
        set({
          cartItems: get().cartItems.map((x) =>
            x._id === id && x.qty > 1 ? { ...x, qty: x.qty - 1 } : x
          ),
        });
      },

      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'nexsoft-cart-storage',
      partialize: (state) => ({ cartItems: state.cartItems }),
    }
  )
);
