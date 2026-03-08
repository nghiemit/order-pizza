import type { Order, OrderPayload } from "../types/order";
import type { PizzaItem } from "../types/PizzaItem";

const API_URL = "https://react-fast-pizza-api.jonas.io/api";

export async function getMenu(): Promise<PizzaItem[]> {
    const res = await fetch(`${API_URL}/menu`);
    console.log(res, 'res');
    if (!res.ok) {
        throw new Error("Failed getting menu")
    }
    const json: { status: string, data: PizzaItem[] } = await res.json();

    return json.data
}

export async function createOrder(
  newOrder: OrderPayload
): Promise<any> {
  try {
    const res = await fetch(`${API_URL}/order`, {
      method: "POST",
      body: JSON.stringify(newOrder),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw new Error();

    const json: { data: Order } = await res.json();
    return json.data;
  } catch {
    throw new Error("Failed creating your order");
  }
}

export async function getOrder(id: string): Promise<Order> {
  const res = await fetch(`${API_URL}/order/${id}`);

  if (!res.ok) throw new Error(`Couldn't find order #${id}`);

  const json: { data: Order } = await res.json();
  return json.data;
}