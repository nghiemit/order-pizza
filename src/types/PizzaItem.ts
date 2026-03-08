export interface PizzaItem {
  id: number;
  name: string;
  unitPrice: number;
  ingredients: string[];
  soldOut: boolean;
  imageUrl: string;
  quantity:number;
  pizzaId:number;
}