import React from 'react'
import Button from '../../ui/Button'
import type { PizzaItem } from '../../types/PizzaItem'
import { useAppDispatch } from '../../redux-toolkit/hooks'
import { addToCart, decrementQuantityCart } from '../../redux-toolkit/features/cartSlice'

export const UpdateItemQuantity = ({ pizza, currentQuantity }: { pizza: PizzaItem, currentQuantity: number }) => {
    console.log(pizza, "ssssss");

    const dispatch = useAppDispatch();
    return (
        <div className="flex items-center gap-2 md:gap-3">
            <Button
                disabled={currentQuantity <= 1}
                type="round"
                onClick={() => dispatch(decrementQuantityCart(pizza.id))}
            >
                -
            </Button>

            <span className="text-sm font-medium">
                {currentQuantity}
            </span>

            <Button
                type="round"
                onClick={() => dispatch(addToCart(pizza))}
            >
                +
            </Button>
        </div>
    )
}
