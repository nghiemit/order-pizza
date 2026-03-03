import type { PizzaItem } from '../../types/PizzaItem'
import Button from '../../ui/Button';
import { UpdateItemQuantity } from '../cart/UpdateItemQuantity';
import { addToCart } from '../../redux-toolkit/features/cartSlice';
import { useAppDispatch, useAppSelector } from '../../redux-toolkit/hooks';
import DeleteItem from '../cart/DeleteItem';
import { formatCurrency } from '../../utils/helpers';

export const MenuItem = ({ item }: { item: PizzaItem }) => {
    console.log(item, 'mmmmmmmmmm');
    const dispatch = useAppDispatch();
    const carts = useAppSelector(state => state.carts);

    const { name, ingredients, unitPrice, soldOut, id } = item;
    const isInCart = carts.find(item => item.id === id)
    console.log(isInCart, "isInCart");

    const handleAddToCart = () => {
        console.log(item, "item");
        dispatch(addToCart(item))
    }
    console.log(carts, 'carts');

    return (
        <li className="flex gap-4 py-2">
            <img
                src={"https://dclaevazetcjjkrzczpc.supabase.co/storage/v1/object/public/pizzas/pizza-1.jpg"}
                alt={"Margherita"}
                className={`h-24 ${soldOut ? "opacity-70 grayscale" : ""}`}
            />

            <div className="flex grow flex-col pt-0.5">
                <p className="font-medium">{name}</p>

                <p className="text-sm capitalize italic text-stone-500">
                    {ingredients.join(", ")}
                </p>

                <div className="mt-auto flex items-center justify-between">
                    {!soldOut ? (
                        <p className="text-sm">{formatCurrency(unitPrice)}</p>
                    ) : (
                        <p className="text-sm font-medium uppercase text-stone-500">
                            {soldOut}
                        </p>
                    )}
            
                    {
                        isInCart && <div className="flex items-center gap-3 sm:gap-8">
                            <UpdateItemQuantity
                                pizza={item}
                                currentQuantity={carts.find(item => item.id === id)?.quantity ?? 1}
                            />
                            <DeleteItem pizzaId={id} />
                        </div>
                    }

                    {
                        !isInCart && <Button type="small" onClick={handleAddToCart}>
                            Add to cart
                        </Button>

                    }
                </div>
            </div>
        </li>
    )
}
