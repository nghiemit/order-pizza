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