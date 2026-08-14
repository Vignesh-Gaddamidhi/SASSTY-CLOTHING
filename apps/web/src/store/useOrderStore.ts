import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OrderItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
  size?: string;
}

export interface UserOrder {
  orderId: string;
  date: string;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentMethod: string;
  gatewayTxId?: string;
  awbNumber?: string;
  carrier?: string;
  totalAmount: number;
  items: OrderItem[];
}

interface OrderStore {
  orders: UserOrder[];
  addOrder: (order: UserOrder) => void;
  setOrders: (orders: UserOrder[]) => void;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders.filter((o) => o.orderId !== order.orderId)],
        })),
      setOrders: (orders) => set({ orders }),
      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "sassty_user_orders_v2",
    }
  )
);
