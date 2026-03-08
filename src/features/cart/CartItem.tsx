import type { PizzaItem } from "../../types/PizzaItem";
import { formatCurrency } from "../../utils/helpers";
import DeleteItem from "./DeleteItem";
import { UpdateItemQuantity } from "./UpdateItemQuantity";



function CartItem({ item }: { item: PizzaItem }) {
    const { name, quantity, unitPrice, id } = item;

    return (
        <li className="py-3 sm:flex sm:items-center sm:justify-between">
            <p className="mb-1 sm:mb-0">
                {quantity} &times; {name}
            </p>

            <div className="flex items-center justify-between sm:gap-6">
                <p className="text-sm font-bold">
                    {formatCurrency(quantity * unitPrice)}
                </p>

                <UpdateItemQuantity
                    pizza={item}
                    currentQuantity={quantity}
                />

                <DeleteItem pizzaId={id} />
            </div>
        </li>
    );
}

export default CartItem;