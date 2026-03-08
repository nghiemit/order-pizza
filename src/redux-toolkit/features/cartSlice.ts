import { createSlice } from "@reduxjs/toolkit";
import type { PizzaItem } from "../../types/PizzaItem";

const initialState: PizzaItem[] = [];

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const itemPizza = action.payload;
            console.log(itemPizza, 'itemPizza');

            const exist = state.find(item => item.id === itemPizza.id);
            if (exist) {
                exist.quantity += 1;
            } else {
                state.push({
                    ...itemPizza,
                    quantity: 1
                })
            }
        },
        removeCartItem: (state, action) => {
            const id = action.payload;
            const newData = state.filter(item => item.id !== id);
            return newData
        },
        decrementQuantityCart: (state, action) => {
            const id = action.payload;
            const newData = state.map(item => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity: item.quantity - 1
                    }
                }
                return item;
            })
            return newData;

        },
        clearCart:() => {
            return []
        }
    }
})
export const {
    addToCart,
    removeCartItem,
    decrementQuantityCart,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;