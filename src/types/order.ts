import type { PizzaItem } from "./PizzaItem";

export type OrderPayload = {
  customer: string;
  phone: string;
  address: string;
  priority: boolean;
  cart: PizzaItem[];
  position: string;
};
export type OrderStatus = "pending" | "preparing" | "delivered";
export type Order = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  position: string;

  status: OrderStatus;
  priority: boolean;

  cart: PizzaItem[];

  createdAt: string;
  estimatedDelivery: string;

  orderPrice: number;
  priorityPrice: number;
};